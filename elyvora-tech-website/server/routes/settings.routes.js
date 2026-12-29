import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import { readSettings, readAdminSettings, saveSettings } from "../controllers/settings.controller.js";

// Public read: the website footer and contact page show these values.
export function settingsRouter() {
  const router = Router();
  router.get("/", readSettings);
  return router;
}

// Admin read/write: used by the Settings screen in the panel.
export function adminSettingsRouter() {
  const router = Router();
  router.use(requireAuth);
  router.use(requirePermission("settings"));
  router.get("/", readAdminSettings);
  router.put("/", saveSettings);
  return router;
}
