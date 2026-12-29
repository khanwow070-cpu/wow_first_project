import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import {
  getSummary,
  getRecent,
  getChart,
  getActivity,
  getNotifications,
  readNotification,
  readAllNotifications,
} from "../controllers/dashboard.controller.js";

export function dashboardRouter() {
  const router = Router();
  router.use(requireAuth);
  router.use(requirePermission("dashboard"));
  router.get("/summary", getSummary);
  router.get("/recent", getRecent);
  router.get("/chart", getChart);
  return router;
}

export function activityRouter() {
  const router = Router();
  router.use(requireAuth);
  // The feed names recent messages, quotes and applicants, so it
  // needs the same dashboard permission as summary/recent/chart.
  router.use(requirePermission("dashboard"));
  router.get("/", getActivity);
  return router;
}

export function notificationsRouter() {
  const router = Router();
  router.use(requireAuth);
  router.get("/", getNotifications);
  router.put("/read-all", readAllNotifications);
  router.put("/:id/read", readNotification);
  return router;
}
