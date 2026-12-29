import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireSuperAdmin } from "../middleware/permissions.js";
import { getActivity, getAlerts, readAlert, readAllAlerts } from "../controllers/activity.controller.js";

// Activity Log, admin alerts and backup are Super Admin territory only.
export function activityRouter() {
  const router = Router();
  router.use(requireAuth);
  router.use(requireSuperAdmin);
  router.get("/", getActivity);
  router.get("/alerts", getAlerts);
  router.put("/alerts/read-all", readAllAlerts);
  router.put("/alerts/:id/read", readAlert);
  return router;
}
