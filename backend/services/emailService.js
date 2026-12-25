import nodemailer from "nodemailer";
import { getEmailConfig } from "../config/env.js";

export async function sendContactEmail({ name, email, subject, message }) {
  const config = getEmailConfig();
  if (!config) {
    const error = new Error("Email configuration is incomplete.");
    error.code = "EMAIL_NOT_CONFIGURED";
    throw error;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
    auth: {
      user: config.user,
      pass: config.password,
    },
  });

  await transporter.sendMail({
    from: config.user,
    to: config.recipient,
    replyTo: email,
    subject: `Portfolio contact: ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
  });
}
