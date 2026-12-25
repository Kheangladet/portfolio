import { randomUUID } from "node:crypto";
import { submitContact } from "../controllers/contactController.js";
import { handleRequestError } from "../middleware/errorHandler.js";
import { prepareRequest, sendError } from "../middleware/http.js";
import { enforceContactRateLimit } from "../middleware/rateLimit.js";
import { readJsonBody } from "../middleware/requestBody.js";

export function createContactHandler({ sendEmail } = {}) {
  return async (req, res) => {
    const requestId = randomUUID();
    if (!prepareRequest(req, res, requestId)) return;

    if (req.method !== "POST") {
      res.setHeader("Allow", "POST, OPTIONS");
      sendError(res, 405, "METHOD_NOT_ALLOWED", "Use POST for this endpoint.", requestId);
      return;
    }

    if (!enforceContactRateLimit(req, res, requestId)) return;

    if (!String(req.headers["content-type"] || "").toLowerCase().includes("application/json")) {
      sendError(res, 415, "UNSUPPORTED_MEDIA_TYPE", "Submit the form as JSON.", requestId);
      return;
    }

    try {
      const body = await readJsonBody(req);
      await submitContact(res, body, sendEmail, requestId);
    } catch (error) {
      handleRequestError(error, res, requestId);
    }
  };
}
