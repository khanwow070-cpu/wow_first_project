import { projectsTable } from "./projects.js";
import { servicesTable, testimonialsTable, blogTable } from "./content.js";
import { teamTable } from "./people.js";
import { jobsTable, applicationsTable, messagesTable, quotesTable } from "./inbox.js";
import { adminsTable } from "./admins.js";
import { uploadsTable } from "./uploads.js";
import { settingsTable } from "./settings.js";
import { passwordResetsTable } from "./passwordResets.js";
import { adminActivityTable } from "./activity.js";
import { technologiesTable } from "./technologies.js";

// All fifteen tables, in creation order. CREATE TABLE IF NOT EXISTS keeps
// restarts and upgrades safe. Existing rows are never touched.
export const tableSchemas = [
  ["projects", projectsTable],
  ["services", servicesTable],
  ["team_members", teamTable],
  ["testimonials", testimonialsTable],
  ["blog_posts", blogTable],
  ["jobs", jobsTable],
  ["job_applications", applicationsTable],
  ["contact_messages", messagesTable],
  ["quote_requests", quotesTable],
  ["admins", adminsTable],
  ["uploads", uploadsTable],
  ["settings", settingsTable],
  ["password_resets", passwordResetsTable],
  ["admin_activity", adminActivityTable],
  ["technologies", technologiesTable],
];
