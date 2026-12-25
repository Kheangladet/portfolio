import { randomUUID } from "node:crypto";
import { prepareRequest, sendError, sendJson } from "../middleware/http.js";

export function createHealthHandler() {
  return (req, res) => {
    const requestId = randomUUID();
    if (!prepareRequest(req, res, requestId)) return;

    if (req.method !== "GET") {
      res.setHeader("Allow", "GET, OPTIONS");
      sendError(res, 405, "METHOD_NOT_ALLOWED", "Use GET for this endpoint.", requestId);
      return;
    }

    sendJson(res, 200, {
      success: true,
      data: { status: "ok" },
      error: null,
      requestId,
    });
  };
}
