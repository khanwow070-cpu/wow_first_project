import app from "./app.js";
import env from "./config/env.js";
import { initDatabaseWithRetry } from "./db/init.js";

// Entry point: start HTTP first so /api/health can report status even
// while the database is still coming up, then set up the database in
// the background (with retries. See db/init.js).
initDatabaseWithRetry();

const server = app.listen(env.port, "0.0.0.0", () => {
  console.log(`ElyvoraTech API running on http://localhost:${env.port}`);
  console.log(`Health check: http://localhost:${env.port}/api/health`);
});

// Slow-loris / hung-connection guards. Uploads are capped at 5 MB, so
// two minutes is generous even on a slow connection.
server.headersTimeout = 15_000;
server.requestTimeout = 120_000;
server.keepAliveTimeout = 5_000;
