export const MAX_REQUEST_BYTES = 8192;

export class RequestBodyError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function readJsonBody(req) {
  const contentLength = Number(req.headers["content-length"]);
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    throw new RequestBodyError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds the size limit.");
  }

  let body = req.body;
  if (body === undefined) {
    const chunks = [];
    let size = 0;

    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_REQUEST_BYTES) {
        throw new RequestBodyError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds the size limit.");
      }
      chunks.push(chunk);
    }

    body = Buffer.concat(chunks).toString("utf8");
  }

  if (Buffer.byteLength(typeof body === "string" ? body : JSON.stringify(body ?? {}), "utf8") > MAX_REQUEST_BYTES) {
    throw new RequestBodyError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds the size limit.");
  }

  if (typeof body === "string" || Buffer.isBuffer(body)) {
    try {
      return JSON.parse(body.toString());
    } catch {
      throw new RequestBodyError(400, "INVALID_JSON", "Request body must be valid JSON.");
    }
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new RequestBodyError(400, "INVALID_JSON", "Request body must be a JSON object.");
  }

  return body;
}
