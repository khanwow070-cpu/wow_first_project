import express from "express";
import cors from "cors";
import env from "./config/env.js";
import { health } from "./controllers/health.controller.js";
import publicRoutes from "./routes/public.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { adminRouter, servicesRouter } from "./routes/admin.routes.js";
import uploadRouter from "./routes/upload.routes.js";
import filesRouter from "./routes/files.routes.js";
import { settingsRouter, adminSettingsRouter } from "./routes/settings.routes.js";
import { adminsRouter } from "./routes/admins.routes.js";
import { activityRouter as adminActivityRouter } from "./routes/activity.routes.js";
import {
  dashboardRouter,
  activityRouter,
  notificationsRouter,
} from "./routes/dashboard.routes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import { securityHeaders } from "./middleware/securityHeaders.js";
import { rateLimit } from "./middleware/rateLimit.js";

// Local development means the site may be opened from any localhost port
// (Vite picks 5173, 5174, ...), so loopback origins are allowed outside
// production, plus whatever ALLOWED_ORIGINS adds for real deployments.
// Auth uses a Bearer token, not cookies, so credentials stay off.
function corsOrigin(origin, callback) {
  if (!origin) return callback(null, true);
  const normalized = origin.replace(/\/+$/, "");
  if (env.allowedOrigins.includes(normalized)) return callback(null, true);
  if (env.allowLocalhostOrigins) {
    try {
      const url = new URL(origin);
      if (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "::1") {
        return callback(null, true);
      }
    } catch {
      // fall through to rejection
    }
  }
  return callback(null, false);
}

const app = express();

app.disable("x-powered-by");
// Only trust X-Forwarded-* when a controlled reverse proxy is in front
// (TRUST_PROXY in .env); otherwise clients could spoof their IP and
// dodge the rate limits below.
app.set("trust proxy", env.trustProxy);

app.use(securityHeaders);
app.use(
  cors({
    origin: corsOrigin,
    credentials: false,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 600,
  })
);
// 5 MB stays because blog content blocks and image fields may carry
// data-URL images; per-field caps in middleware/validate.js keep any
// single value sane, and the rate limits below blunt flooding.
app.use(express.json({ limit: "5mb", parameterLimit: 1000 }));

// Generous global ceiling per IP: normal browsing and admin work never
// reach it, scripted flooding does. Stricter limits sit on the login
// and public-form routes themselves.
app.use(
  "/api",
  rateLimit({
    windowMs: 60_000,
    max: 600,
    message: "Too many requests. Please wait a minute and try again.",
  })
);

app.get("/", (_req, res) => {
  res.json({ success: true, message: "ElyvoraTech API is running" });
});
app.get("/api/health", health);
app.use("/api/files", filesRouter());
app.use("/api/public", publicRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/upload", uploadRouter());
app.use("/api/settings", settingsRouter());
app.use("/api/admin/settings", adminSettingsRouter());
app.use("/api/admin/admins", adminsRouter());
app.use("/api/admin/activity", adminActivityRouter());
app.use("/api/admin", adminRouter());
app.use("/api/services", servicesRouter());
app.use("/api/dashboard", dashboardRouter());
app.use("/api/activity-logs", activityRouter());
app.use("/api/notifications", notificationsRouter());

app.use(notFound);
app.use(errorHandler);

export default app;
