import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { rateLimit } from "../middleware/rateLimit.js";
import { uploadImage } from "../controllers/upload.controller.js";

// Any signed-in admin may upload (content images and the profile
// photo share this endpoint), but not in bulk: each file can be 5 MB
// of database storage.
const uploadLimit = rateLimit({
  windowMs: 60 * 60_000,
  max: 120,
  key: (req) => String(req.admin?.id || ""),
  message: "Too many uploads. Please wait and try again later.",
});

export default function uploadRouter() {
  const router = Router();
  router.post("/", requireAuth, uploadLimit, uploadImage);
  return router;
}
