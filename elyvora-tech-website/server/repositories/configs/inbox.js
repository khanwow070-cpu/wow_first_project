export const applicationsConfig = {
  table: "job_applications",
  columns: [
    "job_id", "job_title", "name", "email", "phone", "resume_url",
    "resume_file", "cover_letter", "status", "notes",
  ],
  jsonFields: [],
  booleanFields: [],
  numberFields: [],
  privateFields: ["resume_data"],
  required: ["name", "email"],
  defaults: { status: "New" },
  orderBy: "id DESC",
  searchColumns: ["name", "email", "job_title", "status"],
  derive() {},
};

export const messagesConfig = {
  table: "contact_messages",
  columns: [
    "name", "email", "phone", "company", "service", "budget", "subject",
    "message", "status", "notes",
  ],
  jsonFields: [],
  booleanFields: [],
  numberFields: [],
  required: ["name", "email", "message"],
  defaults: { status: "New" },
  orderBy: "id DESC",
  searchColumns: ["name", "email", "subject", "status"],
  derive() {},
};

export const quotesConfig = {
  table: "quote_requests",
  columns: [
    "name", "email", "phone", "company", "service", "project_type",
    "budget", "deadline", "attachment", "message", "status", "notes",
  ],
  jsonFields: [],
  booleanFields: [],
  numberFields: [],
  required: ["name", "email"],
  defaults: { status: "New" },
  orderBy: "id DESC",
  searchColumns: ["name", "email", "service", "status"],
  derive() {},
};
