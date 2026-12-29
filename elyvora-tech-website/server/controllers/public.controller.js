import {
  formatCustomBudget,
  publicList,
  submitContact,
  submitQuote,
  submitApplication,
  getApplicationStatus,
} from "../services/public.service.js";
import { cleanField, isPlausibleEmail, isSafeLink } from "../utils/normalize.js";

function listHandler(kind) {
  return async (_req, res) => {
    try {
      res.set("Cache-Control", "no-store");
      res.json(await publicList(kind));
    } catch (error) {
      // A broken database must never blank the site: answering 500
      // makes the frontend keep its built-in fallback content. An
      // empty list with 200 would mean "admin deleted everything"
      // and would clear every section instead.
      console.error(`PUBLIC ${kind.toUpperCase()} ERROR:`, error.message);
      res.set("Cache-Control", "no-store");
      res.status(500).json({ error: "Content could not be loaded." });
    }
  };
}

export const listProjects = listHandler("projects");
export const listServices = listHandler("services");
export const listTeam = listHandler("team");
export const listTestimonials = listHandler("testimonials");
export const listBlog = listHandler("blog");
export const listJobs = listHandler("jobs");
export const listTechnologies = listHandler("technologies");

const FIELD_LABELS = {
  name: "Full Name", email: "Email", message: "Message", service: "Required Service",
  budget: "Your Budget (PKR)", cover_letter: "Cover Letter", project_type: "Project Type",
};

function validateSubmission(body, required) {
  for (const field of required) {
    if (!cleanField(body?.[field])) {
      return `${FIELD_LABELS[field] || field} is required`;
    }
  }
  const name = cleanField(body?.name);
  if (name && !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
    return "Full Name can contain letters and spaces only.";
  }
  if (!isPlausibleEmail(cleanField(body?.email))) {
    return "A valid email address is required";
  }
  const phone = cleanField(body?.phone);
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!/^[+()\-\s0-9]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      return "Enter a valid phone number with 7 to 15 digits.";
    }
  }
  // Length caps mirror the database columns and keep spam payloads
  // small; over-long values get a clear 400, not a database error.
  const caps = {
    name: 120, email: 254, phone: 20, company: 160, service: 160,
    subject: 200, project_type: 100, deadline: 100, timeline: 100,
    message: 5000, details: 5000, project_details: 5000, cover_letter: 5000,
    portfolio: 500, resume_url: 500, linkedin: 500, budget: 40,
  };
  for (const [field, max] of Object.entries(caps)) {
    if (body?.[field] !== undefined && cleanField(body[field]).length > max) {
      return `${FIELD_LABELS[field] || field} must be ${max} characters or less.`;
    }
  }
  // Custom budget: when given, it must be a positive amount in PKR
  // typed by the client himself, not a fixed range.
  if (cleanField(body?.budget) && formatCustomBudget(body.budget) === null) {
    return "Please enter your budget as a positive amount in PKR, for example 150,000.";
  }
  return "";
}

function isHoneypotFilled(body) {
  return Boolean(cleanField(body?.website_url) || cleanField(body?._hp));
}

function submissionHandler(submit, required, failMessage) {
  return async (req, res, next) => {
    try {
      if (isHoneypotFilled(req.body)) {
        return res.status(201).json({ success: true, id: null });
      }
      const problem = validateSubmission(req.body || {}, required);
      if (problem) return res.status(400).json({ error: problem });
      const id = await submit(req.body || {});
      return res.status(201).json({ success: true, id });
    } catch (error) {
      console.error("PUBLIC SUBMISSION ERROR:", error.message);
      return res.status(500).json({ error: failMessage });
    }
  };
}

export const createContact = submissionHandler(
  submitContact,
  ["name", "email", "service", "message"],
  "Could not save your message. Please try again."
);
export const createQuote = submissionHandler(
  submitQuote,
  ["name", "email", "project_type", "service", "budget", "message"],
  "Could not save your quote request. Please try again."
);
export async function createApplication(req, res) {
  try {
    const body = req.body || {};
    if (isHoneypotFilled(body)) return res.status(201).json({ success: true, id: null });
    const requiredProblem = validateSubmission(body, ["name", "email", "cover_letter"]);
    if (requiredProblem) return res.status(400).json({ error: requiredProblem });
    const name = cleanField(body.name);
    if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
      return res.status(400).json({ error: "Full Name can contain letters and spaces only." });
    }
    const phone = cleanField(body.phone);
    if (phone) {
      const digits = phone.replace(/\D/g, "");
      if (!/^[+()\-\s0-9]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
        return res.status(400).json({ error: "Enter a valid phone number with 7 to 15 digits." });
      }
    }
    const portfolio = cleanField(body.portfolio || body.resume_url);
    if (portfolio && !isSafeLink(portfolio, { allowRelative: false })) {
      return res.status(400).json({ error: "Portfolio Link must start with https://." });
    }
    if (cleanField(body.cover_letter).length < 20) {
      return res.status(400).json({ error: "Cover Letter must be at least 20 characters." });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Upload your resume in PDF, DOC or DOCX format." });
    }
    const id = await submitApplication(body, req.file);
    return res.status(201).json({ success: true, id });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ error: error.message });
    console.error("PUBLIC APPLICATION ERROR:", error.message);
    return res.status(500).json({ error: "Could not save your application. Please try again." });
  }
}

export async function checkApplicationStatus(req, res) {
  try {
    const body = req.body || {};
    const jobId = cleanField(body.job_id ?? body.jobId);
    if (!/^\d+$/.test(jobId)) {
      return res.status(400).json({ error: "A valid position is required to check your application status." });
    }
    if (!isPlausibleEmail(cleanField(body.email))) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }
    res.set("Cache-Control", "no-store");
    return res.json(await getApplicationStatus(body));
  } catch (error) {
    console.error("PUBLIC APPLICATION STATUS ERROR:", error.message);
    return res.status(500).json({ error: "Could not check your application status. Please try again." });
  }
}
