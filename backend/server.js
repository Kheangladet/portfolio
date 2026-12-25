import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createContactHandler } from "./routes/contact.js";
import { createHealthHandler } from "./controllers/healthController.js";
import {
  handleUnexpectedError,
  prepareRequest,
  sendError,
} from "./middleware/http.js";

export function createApiServer({ sendEmail } = {}) {
  const routes = {
    "/api/contact": createContactHandler({ sendEmail }),
    "/api/health": createHealthHandler(),
  };

  return createServer((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const handler = routes[pathname];
    if (!handler) {
      const requestId = randomUUID();
      if (!prepareRequest(req, res, requestId)) return;
      sendError(res, 404, "NOT_FOUND", "API endpoint not found.", requestId);
      return;
    }

    try {
      Promise.resolve(handler(req, res)).catch(() => {
        handleUnexpectedError(res, randomUUID());
      });
    } catch {
      handleUnexpectedError(res, randomUUID());
    }
  });
}
