import assert from "node:assert/strict";
import { test } from "node:test";
import { getEmailConfig } from "../config/env.js";

const SMTP_KEYS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_SECURE",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "CONTACT_TO",
];

function setSmtpEnvironment(values) {
  const previous = Object.fromEntries(SMTP_KEYS.map((key) => [key, process.env[key]]));
  SMTP_KEYS.forEach((key) => {
    if (values[key] === undefined) delete process.env[key];
    else process.env[key] = values[key];
  });
  return () => {
    SMTP_KEYS.forEach((key) => {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    });
  };
}

test("SMTP host, port, credentials, and TLS mode are configurable", () => {
  const restore = setSmtpEnvironment({
    SMTP_HOST: "smtp.ethereal.email",
    SMTP_PORT: "587",
    SMTP_SECURE: "false",
    SMTP_USER: "ethereal-user",
    SMTP_PASSWORD: "ethereal-password",
    CONTACT_TO: "preview@example.test",
  });

  try {
    assert.deepEqual(getEmailConfig(), {
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      user: "ethereal-user",
      password: "ethereal-password",
      recipient: "preview@example.test",
    });
  } finally {
    restore();
  }
});

test("SMTP port 465 defaults to secure transport", () => {
  const restore = setSmtpEnvironment({
    SMTP_HOST: "smtp.example.test",
    SMTP_PORT: "465",
    SMTP_USER: "user",
    SMTP_PASSWORD: "password",
  });

  try {
    assert.equal(getEmailConfig().secure, true);
  } finally {
    restore();
  }
});

test("incomplete or invalid SMTP configuration is unavailable", () => {
  const restore = setSmtpEnvironment({
    SMTP_HOST: "smtp.example.test",
    SMTP_PORT: "not-a-port",
    SMTP_USER: "user",
    SMTP_PASSWORD: "password",
  });

  try {
    assert.equal(getEmailConfig(), null);
  } finally {
    restore();
  }
});
