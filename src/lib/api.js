const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(code, message, status, details) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export async function sendContact(payload, { timeoutMs = 10000 } = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new ApiError(
        "INVALID_RESPONSE",
        "The contact service returned an invalid response.",
        response.status,
      );
    }

    if (!response.ok || result?.success !== true) {
      throw new ApiError(
        result?.error?.code || "REQUEST_FAILED",
        result?.error?.message || "The message could not be sent.",
        response.status,
        result?.error?.details,
      );
    }

    return result.data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) {
      throw new ApiError("TIMEOUT", "The request timed out. Please try again.");
    }
    throw new ApiError(
      "NETWORK_ERROR",
      "Unable to reach the contact service. Please try again later.",
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}
