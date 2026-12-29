// Admin rows come straight from the API as JSON, so fields stay loosely
// typed here; each module config below declares how its rows are shown.
export type AdminRow = Record<string, unknown> & { id?: number | string };

export type FieldType = "text" | "email" | "number" | "url" | "date" | "tel" | "textarea" | "select" | "list" | "image" | "blocks";
export type ValidateKind = "name" | "phone" | "email" | "url" | "date" | "year" | "slug" | "rating" | "percent" | "integer" | "number";

export interface FieldConfig {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  help?: string;
  span?: 1 | 2;
  validate?: ValidateKind;
  min?: number;
  max?: number;
  // Prefilled in the Add form, and in the Edit form when an older row
  // has no value saved for this field yet.
  defaultValue?: string;
}

export type ColumnRender = "text" | "main" | "muted" | "status" | "date" | "shortdate" | "rating" | "image";

export interface ColumnConfig {
  key: string;
  label: string;
  render?: ColumnRender;
  subKey?: string;
  imageKey?: string;
}

export interface ViewField {
  key: string;
  label: string;
}

export interface ModuleConfig {
  module: string;
  endpoint: string;
  title: string;
  singular: string;
  searchPlaceholder: string;
  columns: ColumnConfig[];
  fields: FieldConfig[];
  statuses?: string[];
  viewFields: ViewField[];
  exportCsv?: boolean;
  readonly?: boolean;
  emptyText: string;
}
