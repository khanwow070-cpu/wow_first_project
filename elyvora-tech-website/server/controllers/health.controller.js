import pool from "../config/db.js";
import { isDbReady } from "../db/init.js";

// The user's connection proof: server up + database reachable.
export async function health(_req, res) {
  try {
    await pool.query("SELECT 1");
    res.json({
      ok: true,
      status: "ok",
      server: "running",
      database: "connected",
      dbReady: isDbReady(),
      message: "Database connected successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      ok: false,
      status: "degraded",
      server: "running",
      database: "disconnected",
      dbReady: false,
      message: "Database connection failed",
      timestamp: new Date().toISOString(),
    });
  }
}
