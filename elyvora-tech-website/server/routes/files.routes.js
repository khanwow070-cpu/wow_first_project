import { Router } from "express";
import { getFile } from "../controllers/files.controller.js";

export default function filesRouter() {
  const router = Router();
  router.get("/:id", getFile);
  return router;
}
