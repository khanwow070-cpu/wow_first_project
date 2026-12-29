export const teamConfig = {
  table: "team_members",
  columns: [
    "name", "role", "department", "location", "email", "phone", "portfolio_url", "linkedin_url", "github_url", "bio", "image",
    "skills", "social_links", "status", "display_order",
  ],
  jsonFields: ["skills", "social_links"],
  booleanFields: [],
  numberFields: ["display_order"],
  required: ["name", "role"],
  defaults: { status: "Active", location: "Hazara University" },
  orderBy: "display_order ASC, id ASC",
  searchColumns: ["name", "role", "department", "location", "email"],
  derive(data) {
    // The location badge always shows, so a cleared Location box
    // falls back to the home base instead of saving an empty badge.
    if (data.location !== undefined && !String(data.location ?? "").trim()) data.location = "Hazara University";
    else if (typeof data.location === "string") data.location = data.location.trim();
    if (data.status !== undefined && !String(data.status).trim()) data.status = "Active";
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
  },
};

export const careersConfig = {
  table: "jobs",
  columns: [
    "title", "department", "location", "employment_type", "experience",
    "salary_range", "description", "requirements", "required_skills", "benefits", "status",
    "featured", "display_order",
  ],
  jsonFields: ["requirements", "required_skills", "benefits"],
  booleanFields: ["featured"],
  numberFields: ["display_order"],
  required: ["title"],
  defaults: { status: "Published", display_order: 0 },
  orderBy: "display_order ASC, id ASC",
  searchColumns: ["title", "department", "location", "status"],
  derive(data) {
    if (data.status !== undefined && !String(data.status).trim()) data.status = "Published";
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
    if (data.featured === null || data.featured === "") data.featured = 0;
  },
};
