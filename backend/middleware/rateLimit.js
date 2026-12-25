import { sendError } from "./http.js";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestBuckets = new Map();

function getClientKey(req) {
  const forwardedFor = req.headers["x-forwarded-for"];
  if (typeof forwardedFor === "string" && forwardedFor.length > 0) {
    return forwardedFor.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

export function enforceContactRateLimit(req, res, requestId, now = Date.now()) {
  const clientKey = getClientKey(req);
  const bucket = requestBuckets.get(clientKey);

  if (!bucket || now - bucket.startedAt >= WINDOW_MS) {
    requestBuckets.set(clientKey, { startedAt: now, count: 1 });
  } else if (bucket.count >= MAX_REQUESTS) {
    const retryAfter = Math.ceil((WINDOW_MS - (now - bucket.startedAt)) / 1000);
    res.setHeader("Retry-After", String(retryAfter));
    sendError(
      res,
      429,
      "RATE_LIMITED",
      "Too many messages were submitted. Please try again later.",
      requestId,
    );
    return false;
  } else {
    bucket.count += 1;
  }

  if (requestBuckets.size > 1000) {
    for (const [key, value] of requestBuckets) {
      if (now - value.startedAt >= WINDOW_MS) requestBuckets.delete(key);
    }
    if (requestBuckets.size > 1000) {
      const oldestClient = [...requestBuckets.keys()].find((key) => key !== clientKey);
      if (oldestClient) requestBuckets.delete(oldestClient);
    }
  }

  return true;
}
