import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApiServer } from "../server.js";

const sentMessages = [];
let server;
let baseUrl;
let clientNumber = 0;

before(async () => {
  server = createApiServer({
    sendEmail: async (message) => {
      sentMessages.push(message);
    },
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

function nextClientId() {
  clientNumber += 1;
  return `198.51.100.${clientNumber}`;
}

async function postContact(body, { clientId = nextClientId(), rawBody, origin } = {}) {
  const headers = {
    "content-type": "application/json",
    "x-forwarded-for": clientId,
  };
  if (origin) headers.origin = origin;

  return fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers,
    body: rawBody ?? JSON.stringify(body),
  });
}

const validMessage = {
  name: "Casey Example",
  email: "casey@example.test",
  subject: "Portfolio inquiry",
  message: "I would like to discuss a frontend project with you.",
};

test("health endpoint reports a successful JSON response", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.equal(payload.data.status, "ok");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
});

test("valid contact requests are delivered without returning submitted data", async () => {
  sentMessages.length = 0;
  const response = await postContact(validMessage);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.equal(sentMessages.length, 1);
  assert.equal(sentMessages[0].email, validMessage.email);
  assert.equal(payload.data.message, "Message sent successfully.");
  assert.equal(JSON.stringify(payload).includes(validMessage.email), false);
});

test("header newlines are removed from submitted subjects", async () => {
  sentMessages.length = 0;
  const response = await postContact({
    ...validMessage,
    subject: "Project inquiry\r\nBcc: attacker@example.test",
  });

  assert.equal(response.status, 200);
  assert.equal(sentMessages[0].subject, "Project inquiry Bcc: attacker@example.test");
  assert.equal(/[\r\n]/.test(sentMessages[0].subject), false);
});

test("missing and invalid fields are rejected before delivery", async () => {
  const response = await postContact({
    ...validMessage,
    name: "",
    email: "not-an-email",
    subject: "x",
    message: "short",
  });
  const payload = await response.json();

  assert.equal(response.status, 422);
  assert.equal(payload.error.code, "VALIDATION_FAILED");
  assert.deepEqual(
    payload.error.details.map(({ field }) => field),
    ["name", "email", "subject", "message"],
  );
});

test("oversized requests are rejected", async () => {
  const rawBody = JSON.stringify({ ...validMessage, message: "x".repeat(9000) });
  const response = await postContact(null, { rawBody });
  const payload = await response.json();

  assert.equal(response.status, 413);
  assert.equal(payload.error.code, "PAYLOAD_TOO_LARGE");
});

test("honeypot submissions are rejected", async () => {
  const response = await postContact({ ...validMessage, website: "filled-in" });
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error.code, "INVALID_SUBMISSION");
});

test("contact submissions are rate limited by client", async () => {
  const clientId = "203.0.113.42";
  let lastResponse;

  for (let index = 0; index < 6; index += 1) {
    lastResponse = await postContact(validMessage, { clientId });
  }

  assert.equal(lastResponse.status, 429);
  assert.equal(lastResponse.headers.get("retry-after") !== null, true);
});

test("contact requests only allow configured frontend origins", async () => {
  const response = await postContact(validMessage, {
    origin: "https://not-the-portfolio.example",
  });
  const payload = await response.json();

  assert.equal(response.status, 403);
  assert.equal(payload.error.code, "ORIGIN_NOT_ALLOWED");
});
