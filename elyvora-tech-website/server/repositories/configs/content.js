import { slugify } from "../../utils/normalize.js";

export const servicesConfig = {
  table: "services",
  columns: [
    "name", "slug", "category", "short_description", "description",
    "long_description", "image", "icon", "features", "benefits", "technologies",
    "deliverables", "delivery_time", "pricing_type", "price", "currency", "cta_text",
    "cta_link", "status", "visibility", "active", "featured", "display_order",
  ],
  jsonFields: ["features", "benefits", "technologies", "deliverables"],
  booleanFields: ["active", "featured"],
  numberFields: ["price", "display_order"],
  required: ["name"],
  defaults: { status: "Published" },
  orderBy: "display_order ASC, id ASC",
  searchColumns: ["name", "slug", "category", "status"],
  derive(data, body) {
    if (!data.slug && body.name) data.slug = slugify(body.name);
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
    if (data.featured === null || data.featured === "") data.featured = 0;
    if (data.status !== undefined) {
      // Effective status after defaults: a blank Status box on a new
      // service defaults to Published and must be visible, not Draft.
      const published = ["Published", "Active", "Live"].includes(String(data.status));
      data.visibility = published ? "Published" : "Draft";
      data.active = published ? 1 : 0;
    }
  },
};

export const testimonialsConfig = {
  table: "testimonials",
  columns: ["name", "role", "company", "content", "image", "rating", "status", "featured", "display_order"],
  jsonFields: [],
  booleanFields: ["featured"],
  numberFields: ["rating", "display_order"],
  required: ["name", "content"],
  defaults: { status: "Active", display_order: 0 },
  orderBy: "display_order ASC, id ASC",
  searchColumns: ["name", "company", "content", "status"],
  derive(data) {
    if (data.featured === null || data.featured === "") data.featured = 0;
    // A cleared Status or Display Order box must not hide the review
    // or save null into the NOT NULL display_order column.
    if (data.status !== undefined && !String(data.status).trim()) data.status = "Active";
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
  },
};

export const blogConfig = {
  table: "blog_posts",
  columns: [
    "title", "slug", "category", "author", "author_role", "excerpt",
    "content", "content_blocks", "image", "tags", "status", "published_at", "featured",
  ],
  jsonFields: ["tags", "content_blocks"],
  booleanFields: ["featured"],
  numberFields: [],
  required: ["title"],
  defaults: { status: "Draft" },
  orderBy: "id DESC",
  searchColumns: ["title", "slug", "category", "author", "status"],
  derive(data, body) {
    if (!data.slug && body.title) data.slug = slugify(body.title);
    if (String(data.status ?? body.status) === "Published" && !body.published_at && !data.published_at) {
      data.published_at = new Date().toISOString().slice(0, 19).replace("T", " ");
    }
  },
};

export const technologiesConfig = {
  table: "technologies",
  columns: [
    "name", "slug", "category", "description", "overview", "how_we_use",
    "how_we_deliver", "use_cases", "related_services", "features",
    "level", "status", "display_order",
  ],
  jsonFields: ["how_we_deliver", "use_cases", "related_services", "features"],
  booleanFields: [],
  numberFields: ["level", "display_order"],
  required: ["name", "category"],
  // Level 0 means no proficiency percentage is claimed or shown.
  defaults: { status: "Active", level: 0 },
  orderBy: "display_order ASC, id ASC",
  searchColumns: ["name", "slug", "category", "status"],
  derive(data, body) {
    if (!data.slug && body.name) data.slug = slugify(body.name);
    if (data.level === null || data.level === "") data.level = 0;
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
    if (data.status !== undefined && !String(data.status).trim()) data.status = "Active";
  },
};
