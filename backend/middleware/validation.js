const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeText(value, { multiline = false } = {}) {
  if (typeof value !== "string") return null;

  const lines = value
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\p{Cc}/gu, ""));
  return (multiline ? lines.join("\n") : lines.join(" ")).trim();
}

function addError(errors, field, message) {
  errors.push({ field, message });
}

export function validateContactPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { value: null, errors: [{ field: "body", message: "Submit a JSON object." }] };
  }

  const name = normalizeText(body.name);
  const email = normalizeText(body.email);
  const subject = normalizeText(body.subject);
  const message = normalizeText(body.message, { multiline: true });
  const errors = [];

  if (!name || name.length < 2 || name.length > 80) {
    addError(errors, "name", "Name must be between 2 and 80 characters.");
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    addError(errors, "email", "Enter a valid email address (maximum 254 characters).");
  }
  if (!subject || subject.length < 3 || subject.length > 120) {
    addError(errors, "subject", "Subject must be between 3 and 120 characters.");
  }
  if (!message || message.length < 20 || message.length > 1000) {
    addError(errors, "message", "Message must be between 20 and 1000 characters.");
  }

  const honeypot = normalizeText(body.website);
  if (body.website !== undefined && honeypot === null) {
    addError(errors, "website", "Invalid form submission.");
  } else if (honeypot) {
    addError(errors, "website", "Invalid form submission.");
  }

  return {
    value: errors.length === 0 ? { name, email, subject, message } : null,
    errors,
  };
}
