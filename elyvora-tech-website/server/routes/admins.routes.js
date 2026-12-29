import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireSuperAdmin } from "../middleware/permissions.js";
import { getAdmins, addAdmin, editAdmin, removeAdmin } from "../controllers/admins.controller.js";

// Admin account management is Super Admin territory only.
export function adminsRouter() {
  const router = Router();
  router.use(requireAuth);
  router.use(requireSuperAdmin);
  router.get("/", getAdmins);
  router.post("/", addAdmin);
  router.put("/:id", editAdmin);
  router.delete("/:id", removeAdmin);
  return router;
}
