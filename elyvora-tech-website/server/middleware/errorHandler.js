// Fallbacks mounted last in app.js: unknown API routes get a JSON 404 and
// any thrown error becomes the standard { error } shape the frontend reads.
// Internal details (SQL text, table names, stack traces, file paths) are
// logged on the server only; clients get a generic message unless the
// error was deliberately marked as safe to show (err.status < 500).
export function notFound(_req, res) {
  res.status(404).json({ error: "Route not found." });
}

const SAFE_DB_ERRORS = {
  ER_DUP_ENTRY: "A record with this unique value already exists.",
  ER_DATA_TOO_LONG: "One of the fields is too long. Please shorten it and try again.",
  ER_BAD_NULL_ERROR: "A required field is missing.",
  ER_TRUNCATED_WRONG_VALUE: "One of the fields has an invalid value.",
  ER_WARN_DATA_OUT_OF_RANGE: "One of the fields has a value outside the allowed range.",
};

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  // Malformed or oversized JSON bodies from express.json().
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON." });
  }
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body is too large." });
  }
  console.error("API ERROR:", err);
  if (err && SAFE_DB_ERRORS[err.code]) {
    return res.status(400).json({ error: SAFE_DB_ERRORS[err.code] });
  }
  const status = Number(err?.status) || 500;
  if (status >= 400 && status < 500 && err.message) {
    return res.status(status).json({ error: err.message });
  }
  return res.status(500).json({ error: "Something went wrong on the server. Please try again." });
}
