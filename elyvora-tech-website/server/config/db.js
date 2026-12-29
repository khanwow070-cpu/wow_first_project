import mysql from "mysql2/promise";
import env from "./env.js";

// Shared connection pool. Created up front so the HTTP server can start
// even while MySQL is still booting; queries simply fail until the
// database is reachable and db/init.js finishes the setup.
const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.name,
  ...(env.db.ssl ? { ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true } } : {}),
  waitForConnections: true,
  connectionLimit: 10,
  charset: "utf8mb4",
});

export default pool;
