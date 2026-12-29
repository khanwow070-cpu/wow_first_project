import { Router } from "express";
import multer from "multer";
import {
  listProjects,
  listServices,
  listTeam,
  listTestimonials,
  listBlog,
  listJobs,
  listTechnologies,
  createContact,
  createQuote,
  createApplication,
  checkApplicationStatus,
} from "../controllers/public.controller.js";
import { rateLimit, emailKey } from "../middleware/rateLimit.js";
import { sniffResumeType, RESUME_EXTENSIONS, hasAllowedExtension } from "../utils/fileType.js";

const router = Router();

const RESUME_TYPES = new Set(Object.keys(RESUME_EXTENSIONS));

const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 20, fieldSize: 64 * 1024, parts: 25 },
  fileFilter: (_req, file, cb) => {
    const validName = /\.(pdf|doc|docx)$/i.test(file.originalname || "");
    if (validName && RESUME_TYPES.has(file.mimetype)) return cb(null, true);
    return cb(new Error("Resume must be a PDF, DOC or DOCX file."));
  },
});

function parseApplicationUpload(req, res, next) {
  if (!String(req.headers["content-type"] || "").includes("multipart/form-data")) return next();
  return resumeUpload.single("resume")(req, res, (error) => {
    if (error) {
      const message = error.code === "LIMIT_FILE_SIZE"
        ? "Resume is too large. Maximum size is 5 MB."
        : "Resume must be a PDF, DOC or DOCX file.";
      return res.status(400).json({ error: message });
    }
    // The declared mimetype and file name can both be faked; the file
    // bytes must agree with them before anything is stored.
    if (req.file) {
      const sniffed = sniffResumeType(req.file.buffer);
      if (!sniffed || sniffed !== req.file.mimetype || !hasAllowedExtension(req.file.originalname, RESUME_EXTENSIONS[sniffed])) {
        return res.status(400).json({ error: "Resume must be a real PDF, DOC or DOCX file." });
      }
    }
    return next();
  });
}

const MIN = 60_000;
// Spam ceilings for the public forms. A real visitor sends one or two
// messages; these only bite scripted flooding.
const formLimit = rateLimit({
  windowMs: 10 * MIN,
  max: 8,
  message: "Too many messages sent. Please wait a few minutes and try again.",
});
const formEmailLimit = rateLimit({
  windowMs: 60 * MIN,
  max: 10,
  key: emailKey,
  message: "Too many messages sent with this email. Please wait and try again later.",
});
const applicationLimit = rateLimit({
  windowMs: 30 * MIN,
  max: 6,
  message: "Too many applications sent. Please wait a few minutes and try again.",
});
// Status lookup is an exact email + position match; limiting it stops
// probing for other people's applications.
const statusIpLimit = rateLimit({
  windowMs: 10 * MIN,
  max: 60,
  message: "Too many status checks. Please wait a few minutes and try again.",
});
const statusEmailLimit = rateLimit({
  windowMs: 10 * MIN,
  max: 20,
  key: emailKey,
  message: "Too many status checks for this email. Please wait a few minutes and try again.",
});

router.get("/projects", listProjects);
router.get("/services", listServices);
router.get("/team", listTeam);
router.get("/testimonials", listTestimonials);
router.get("/blog", listBlog);
router.get("/jobs", listJobs);
router.get("/technologies", listTechnologies);
router.post("/contact", formLimit, formEmailLimit, createContact);
router.post("/quotes", formLimit, formEmailLimit, createQuote);
router.post("/applications", applicationLimit, parseApplicationUpload, createApplication);
router.post("/applications/status", statusIpLimit, statusEmailLimit, checkApplicationStatus);

export default router;
