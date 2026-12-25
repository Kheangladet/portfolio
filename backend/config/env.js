export function getAllowedOrigins() {
  const configuredOrigins = process.env.FRONTEND_ORIGINS;
  if (configuredOrigins) {
    return configuredOrigins
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
  }

  if (process.env.NODE_ENV !== "production") {
    return ["http://localhost:5173"];
  }

  return process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : [];
}

export function getEmailConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD?.replace(/\s/g, "");
  const recipient = process.env.CONTACT_TO?.trim() || user;
  const secureSetting = process.env.SMTP_SECURE?.toLowerCase();

  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !user ||
    !password ||
    !recipient ||
    (secureSetting !== undefined && !["true", "false"].includes(secureSetting))
  ) {
    return null;
  }

  return {
    host,
    port,
    secure: secureSetting === undefined ? port === 465 : secureSetting === "true",
    user,
    password,
    recipient,
  };
}
