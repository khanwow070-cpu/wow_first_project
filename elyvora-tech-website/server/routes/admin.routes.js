import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import { downloadApplicationResume, makeModuleController } from "../controllers/admin.controller.js";
import { moduleConfigs } from "../repositories/configs/index.js";

const ROUTE_PERMISSIONS = { careers: "jobs" };

function moduleRouter(config, permissionKey) {
  const router = Router();
  if (permissionKey) router.use(requirePermission(permissionKey));
  const controller = makeModuleController(config, permissionKey);
  router.get("/", controller.list);
  router.get("/:id", controller.getOne);
  router.post("/", controller.create);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.remove);
  return router;
}

// Every admin route sits behind the JWT check. Modules are mounted by
// the names the admin panel uses; services additionally lives at
// /api/services (the path the panel has always called).
export function adminRouter() {
  const router = Router();
  router.use(requireAuth);
  router.get("/applications/:id/resume", requirePermission("applications"), downloadApplicationResume);
  for (const name of ["projects", "team", "testimonials", "blog", "careers", "jobs", "applications", "messages", "quotes", "technologies"]) {
    router.use(`/${name}`, moduleRouter(moduleConfigs[name], ROUTE_PERMISSIONS[name] || name));
  }
  return router;
}

export function servicesRouter() {
  const router = Router();
  router.use(requireAuth);
  router.use("/", moduleRouter(moduleConfigs.services, "services"));
  return router;
}
