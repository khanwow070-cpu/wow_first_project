import { slugify } from "../../utils/normalize.js";

// Projects carry two legacy visibility flags (published + visibility)
// alongside the status the admin form edits, so derive keeps all three
// in sync: Published/Live are public, everything else is not.
export const projectsConfig = {
  table: "projects",
  columns: [
    "name", "slug", "category", "industry", "project_type", "client", "year",
    "duration", "status", "description", "long_description", "challenge",
    "solution", "features", "image", "technologies", "results", "live_url",
    "github_url", "demo_url", "app_store_url", "play_store_url", "published",
    "visibility", "featured", "display_order",
  ],
  jsonFields: ["features", "technologies", "results"],
  booleanFields: ["published", "featured"],
  numberFields: ["display_order"],
  required: ["name", "category"],
  defaults: { status: "Draft", duration: "Not specified" },
  orderBy: "display_order ASC, id DESC",
  searchColumns: ["name", "slug", "category", "client", "status", "description"],
  derive(data, body) {
    if (!data.slug && body.name) data.slug = slugify(body.name);
    if (data.display_order === null || data.display_order === "") data.display_order = 0;
    if (data.featured === null || data.featured === "") data.featured = 0;
    if (data.status !== undefined) {
      const status = String(data.status);
      if (status === "Published" || status === "Live") {
        data.published = 1;
        data.visibility = "Published";
      } else {
        data.published = 0;
        data.visibility = status;
      }
    }
  },
};
