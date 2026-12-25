import { randomUUID } from "node:crypto";
import { validateContactPayload } from "../middleware/validation.js";
import { sendContactEmail } from "../services/emailService.js";

export async function submitContact(res, body, sendEmail = sendContactEmail, requestId = randomUUID()) {
  const { value, errors } = validateContactPayload(body);

  if (errors.length > 0) {
    const honeypotFilled = errors.some((error) => error.field === "website");
    const status = honeypotFilled ? 400 : 422;
    const code = honeypotFilled ? "INVALID_SUBMISSION" : "VALIDATION_FAILED";
    const message = honeypotFilled
      ? "The submitted form is invalid."
      : "Check the highlighted fields and try again.";

    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify({
      success: false,
      data: null,
      error: { code, message, details: errors },
      requestId,
    }));
    return;
  }

  await sendEmail(value);
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify({
    success: true,
    data: { message: "Message sent successfully." },
    error: null,
    requestId,
  }));
}
