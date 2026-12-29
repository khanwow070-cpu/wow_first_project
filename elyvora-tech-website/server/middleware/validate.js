import { cleanField, isPlausibleEmail, isSafeLink } from "../utils/normalize.js";

// Returns the list of required fields that are missing/empty in a payload.
export function missingFields(body, fields) {
  return fields.filter((field) => cleanField(body?.[field]) === "");
}

export function requireFields(fields) {
  return (req, res, next) => {
    const missing = missingFields(req.body, fields);
    if (missing.length) {
      return res.status(400).json({ error: `Missing required field(s): ${missing.join(", ")}` });
    }
    return next();
  };
}

export function validEmail(value) {
  return isPlausibleEmail(cleanField(value));
}

const PERSON_TABLES = new Set(["team_members", "testimonials", "job_applications", "contact_messages", "quote_requests"]);

// Server side mirror of the admin form rules, so invalid values cannot
// be saved even if a request skips the browser form.
export function validatePayload(config, body) {
  const columns = new Set(config.columns || []);
  const get = (field) => (columns.has(field) && body?.[field] !== undefined ? cleanField(body[field]) : null);
  const name = get("name");
  if (name && PERSON_TABLES.has(config.table) && !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
    return "Name can contain letters and spaces only. Numbers are not allowed.";
  }
  const author = get("author");
  if (author && !/^[\p{L}][\p{L}\s.'-]*$/u.test(author)) {
    return "Author can contain letters and spaces only. Numbers are not allowed.";
  }
  const email = get("email");
  if (email && !isPlausibleEmail(email)) return "Enter a valid email address.";
  const phone = get("phone");
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!/^[+()\- 0-9]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      return "Phone must be a valid phone number with 7 to 15 digits.";
    }
  }
  for (const field of ["portfolio_url", "resume_url", "linkedin_url", "github_url", "live_url", "demo_url", "app_store_url", "play_store_url"]) {
    const value = get(field);
    if (value && !isSafeLink(value, { allowRelative: false })) {
      return "Links must be valid and start with https://.";
    }
  }
  const ctaLink = get("cta_link");
  if (ctaLink && !isSafeLink(ctaLink)) return "Button Link must start with https:// or be a page path like /contact.";
  const image = get("image");
  if (image && !isSafeLink(image, { allowDataImage: true })) {
    return "Image must be an uploaded image or a valid https:// link.";
  }
  const published = get("published_at");
  if (published) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(published);
    if (!match) return "Publish Date must be a valid date.";
    const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
    const date = new Date(Date.UTC(y, m - 1, d));
    if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
      return "Publish Date must be a real calendar date.";
    }
  }
  const year = get("year");
  if (year && (!/^\d{4}$/.test(year) || Number(year) < 1900 || Number(year) > 2100)) {
    return "Year must be a 4 digit year, for example 2026.";
  }
  const slug = get("slug");
  if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return "Slug can contain small letters, numbers and hyphens only.";
  }
  const price = body?.price;
  if (columns.has("price") && price !== undefined && price !== null && price !== "") {
    const n = Number(price);
    if (!Number.isFinite(n) || n < 0 || n > 1000000000000) return "Price must be a number of 0 or more.";
  }
  const rating = body?.rating;
  if (columns.has("rating") && rating !== undefined && rating !== null && rating !== "") {
    const n = Number(rating);
    if (!Number.isInteger(n) || n < 1 || n > 5) return "Rating must be a whole number from 1 to 5.";
  }
  if (columns.has("content_blocks") && body?.content_blocks !== undefined && body.content_blocks !== null && body.content_blocks !== "") {
    let blocks = body.content_blocks;
    if (typeof blocks === "string") { try { blocks = JSON.parse(blocks); } catch { return "Blog content blocks are not valid."; } }
    if (!Array.isArray(blocks)) return "Blog content blocks must be a list of blocks.";
    if (blocks.length > 300) return "Blog content has too many blocks.";
    for (const block of blocks) {
      if (!block || typeof block !== "object") return "Each blog block must be an object.";
      if (!["heading", "paragraph", "quote", "list", "image"].includes(block.type)) return "Blog block type is not supported.";
      if (block.type === "list" && block.items !== undefined && !Array.isArray(block.items)) return "List block items must be a list.";
      if (block.type === "image" && block.src) {
        if (!isSafeLink(String(block.src), { allowDataImage: true })) {
          return "Image block link must be an uploaded image or start with https://.";
        }
      }
      if (typeof block.text === "string" && block.text.length > 20000) return "A blog block is too long.";
      if (Array.isArray(block.items)) {
        if (block.items.length > 100) return "A list block can have at most 100 items.";
        for (const item of block.items) {
          if (typeof item !== "string" || item.length > 2000) return "List block items must be short plain text.";
        }
      }
    }
  }
  const level = body?.level;
  if (columns.has("level") && level !== undefined && level !== null && level !== "") {
    const n = Number(level);
    if (!Number.isFinite(n) || n < 0 || n > 100) return "Skill Level must be a number from 0 to 100.";
  }
  // Plain text lists (Benefits, You receive, Required Skills and the
  // older list fields) must arrive as a list of short text items, or
  // as one comma separated string from an older client.
  const LIST_LABELS = {
    benefits: "Benefits", deliverables: "You receive", required_skills: "Required Skills",
    features: config.table === "services" ? "What is included" : config.table === "technologies" ? "Key features" : "Key Features",
    how_we_deliver: "How we deliver with it", use_cases: "Use cases",
    related_services: "Related services",
    technologies: "Technologies", skills: "Skills and Experience",
    requirements: "Responsibilities", tags: "Tags",
  };
  for (const [field, label] of Object.entries(LIST_LABELS)) {
    if (!columns.has(field) || body?.[field] === undefined || body[field] === null || body[field] === "") continue;
    let items = body[field];
    if (typeof items === "string") {
      try {
        const parsed = JSON.parse(items);
        items = Array.isArray(parsed) ? parsed : items.split(",");
      } catch {
        items = items.split(",");
      }
    }
    if (!Array.isArray(items)) return `${label} must be a list of items separated by commas.`;
    if (items.length > 50) return `${label} can have at most 50 items.`;
    for (const item of items) {
      if (typeof item !== "string") return `${label} items must be plain text.`;
      if (item.trim().length > 500) return `Each ${label} item must be 500 characters or less.`;
    }
  }
  if (columns.has("location") && body?.location !== undefined && body.location !== null && body.location !== "") {
    if (typeof body.location !== "string") return "Location must be plain text.";
    const max = config.table === "jobs" ? 150 : 255;
    if (body.location.trim().length > max) return `Location must be ${max} characters or less.`;
  }
  const displayOrder = body?.display_order;
  if (columns.has("display_order") && displayOrder !== undefined && displayOrder !== null && displayOrder !== "") {
    const n = Number(displayOrder);
    if (!Number.isInteger(n) || n < 0) return "Display Order must be a whole number of 0 or more.";
  }
  if (slug && slug.length > 170) return "Slug must be 170 characters or less.";
  if (columns.has("featured") && body?.featured !== undefined && body.featured !== null && body.featured !== "") {
    const n = Number(body.featured);
    if (n !== 0 && n !== 1) return "Featured must be 1 for yes or 0 for no.";
  }
  // Status whitelist per module, mirroring the admin form options
  // (plus legacy values so older rows stay saveable). Anything else
  // is rejected instead of being stored and silently treated as
  // hidden or, worse, published by a public query.
  const STATUS_OPTIONS = {
    projects: ["Published", "Live", "In Progress", "Draft"],
    services: ["Published", "Draft", "Active", "Live", "Hidden"],
    blog_posts: ["Published", "Draft"],
    technologies: ["Active", "Hidden", "Published"],
    team_members: ["Active", "Hidden"],
    testimonials: ["Active", "Hidden", "Published"],
    jobs: ["Published", "Draft", "Closed", "Open"],
    job_applications: ["New", "Reviewing", "In Progress", "Shortlisted", "Interview", "Selected", "Rejected"],
    contact_messages: ["New", "Read", "Replied", "Unread"],
    quote_requests: ["New", "Pending", "Quoted", "Accepted", "Rejected", "Read"],
  };
  const allowedStatuses = STATUS_OPTIONS[config.table];
  if (allowedStatuses && body?.status !== undefined && String(body.status).trim()) {
    if (!allowedStatuses.includes(String(body.status).trim())) {
      return `Status must be one of: ${allowedStatuses.join(", ")}.`;
    }
  }
  // Type and length guard for every writable column: objects/arrays
  // must not land in text columns, and over-long values get a clear
  // 400 here instead of a database error.
  const jsonFields = new Set(config.jsonFields || []);
  const SHORT_FIELDS = new Set([
    "name", "title", "slug", "category", "status", "visibility", "email", "phone",
    "company", "subject", "service", "location", "department", "role", "author",
    "author_role", "client", "industry", "project_type", "employment_type",
    "experience", "salary_range", "delivery_time", "pricing_type", "currency",
    "cta_text", "icon", "job_title", "budget", "deadline", "duration", "year",
  ]);
  for (const field of config.columns || []) {
    const value = body?.[field];
    if (value === undefined || value === null) continue;
    if (jsonFields.has(field)) continue;
    if (typeof value === "object") return `${field} must be plain text.`;
    if (typeof value === "string") {
      const max = field === "image" ? 4_500_000 : SHORT_FIELDS.has(field) ? 500 : 100_000;
      if (value.length > max) return `${field} is too long. Maximum ${max} characters.`;
    }
  }
  // social_links is a small object of profile links (plus a legacy
  // location text); validate its shape and link schemes.
  if (columns.has("social_links") && body?.social_links !== undefined && body.social_links !== null && body.social_links !== "") {
    let links = body.social_links;
    if (typeof links === "string") { try { links = JSON.parse(links); } catch { return "Social links are not valid."; } }
    if (!links || typeof links !== "object" || Array.isArray(links)) return "Social links must be a set of links.";
    for (const [key, value] of Object.entries(links)) {
      if (typeof value !== "string" || value.length > 500) return "Social links must be short plain text links.";
      if (value && key !== "location" && !isSafeLink(value, { allowRelative: false })) {
        return "Social links must start with https://.";
      }
    }
  }
  // results is a plain list like the other list fields.
  if (columns.has("results") && body?.results !== undefined && body.results !== null && body.results !== "") {
    let items = body.results;
    if (typeof items === "string") {
      try { const parsed = JSON.parse(items); items = Array.isArray(parsed) ? parsed : items.split(","); }
      catch { items = items.split(","); }
    }
    if (!Array.isArray(items) || items.length > 50) return "Results must be a list of at most 50 items.";
    for (const item of items) {
      if ((typeof item !== "string" && typeof item !== "number") || String(item).length > 500) {
        return "Results items must be short plain text.";
      }
    }
  }
  return "";
}
