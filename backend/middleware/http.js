import { getAllowedOrigins } from "../config/env.js";

export function setSecurityHeaders(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");

  if (process.env.NODE_ENV === "production" && req.headers["x-forwarded-proto"] === "https") {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
}

export function sendJson(res, status, payload, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  Object.entries(headers).forEach(([name, value]) => res.setHeader(name, value));
  res.end(JSON.stringify(payload));
}

export function sendError(res, status, code, message, requestId, details) {
  const error = { code, message };
  if (details) error.details = details;

  sendJson(res, status, {
    success: false,
    data: null,
    error,
    requestId,
  });
}

export function prepareRequest(req, res, requestId) {
  setSecurityHeaders(req, res);

  const origin = req.headers.origin;
  if (origin) {
    const allowedOrigins = getAllowedOrigins();
    if (!allowedOrigins.includes(origin)) {
      sendError(res, 403, "ORIGIN_NOT_ALLOWED", "This request origin is not allowed.", requestId);
      return false;
    }

    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "600");
  }

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return false;
  }

  return true;
}

export function handleUnexpectedError(res, requestId) {
  console.error("api_request_failed", {
    requestId,
    category: "unexpected",
  });
  sendError(res, 500, "INTERNAL_ERROR", "The request could not be completed.", requestId);
}
