import { sendError } from "./http.js";

export function handleRequestError(error, res, requestId) {
  if (error?.status && error?.code) {
    sendError(res, error.status, error.code, error.message, requestId);
    return;
  }

  if (error?.code === "EMAIL_NOT_CONFIGURED") {
    console.error("contact_email_unavailable", { requestId, category: "configuration" });
    sendError(
      res,
      503,
      "CONTACT_UNAVAILABLE",
      "The contact service is temporarily unavailable.",
      requestId,
    );
    return;
  }

  console.error("contact_email_failed", { requestId, category: "delivery" });
  sendError(
    res,
    502,
    "EMAIL_DELIVERY_FAILED",
    "The message could not be delivered. Please try again later.",
    requestId,
  );
}
