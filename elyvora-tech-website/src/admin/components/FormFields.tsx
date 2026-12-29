import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FieldConfig } from "../types";
import { cn } from "../../lib/cn";
import { ImageUploadField } from "./ImageUploadField";
import { BlogBlockEditor } from "./BlogBlockEditor";

import { adminInputCls, adminLabelCls } from "./fieldStyles";
import { kindOf, sanitizeField, validateField } from "../validation";

type Props = {
  fields: FieldConfig[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
  errors?: Record<string, string>;
};

function Label({ id, field }: { id: string; field: FieldConfig }) {
  return (
    <label htmlFor={id} className={adminLabelCls}>
      {field.label}
      {field.required && <span className="text-brand" aria-hidden="true"> *</span>}
    </label>
  );
}

export function FormFields({ fields, values, onChange, errors = {} }: Props) {
  const prefix = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const errorFor = (field: FieldConfig, value: string) =>
    errors[field.name] || (touched[field.name] ? validateField(field, value) : "");
  const helpNote = (field: FieldConfig) =>
    field.help ? <p id={`${prefix}-${field.name}-help`} className="mt-1.5 text-xs leading-relaxed text-muted-2">{field.help}</p> : null;
  const describedBy = (field: FieldConfig, value: string) =>
    [field.help ? `${prefix}-${field.name}-help` : "", errorFor(field, value) ? `${prefix}-${field.name}-error` : ""].filter(Boolean).join(" ") || undefined;
  const errorNote = (field: FieldConfig, value: string) => {
    const message = errorFor(field, value);
    return message ? <p id={`${prefix}-${field.name}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">{message}</p> : null;
  };
  return (
    <div className="grid gap-4 [&>*]:min-w-0 sm:grid-cols-2">
      {fields.map((field) => {
        const value = values[field.name] ?? "";
        const span = field.span === 2 ? "sm:col-span-2" : "";
        const id = `${prefix}-${field.name}`;
        if (field.type === "blocks") {
          return (
            <div key={field.name} className="sm:col-span-2">
              <BlogBlockEditor value={value} onChange={(v) => onChange(field.name, v)} error={errors[field.name]} />
              {helpNote(field)}
            </div>
          );
        }
        if (field.type === "image") {
          return (
            <div key={field.name} className={span}>
              <ImageUploadField label={field.label} required={field.required} value={value} onChange={(v) => onChange(field.name, v)} />
              {helpNote(field)}
            </div>
          );
        }
        if (field.type === "select") {
          const options = value && !(field.options || []).includes(value)
            ? [value, ...(field.options || [])]
            : field.options || [];
          return (
            <div key={field.name} className={span}>
              <Label id={id} field={field} />
              <div className="relative">
                <select id={id} required={field.required} aria-describedby={describedBy(field, value)} aria-invalid={Boolean(errorFor(field, value))} onBlur={() => setTouched((s) => ({ ...s, [field.name]: true }))} style={{ paddingRight: "2.5rem" }} className={cn(adminInputCls, "appearance-none pr-10")} value={value} onChange={(e) => onChange(field.name, e.target.value)}>
                  <option value="">Select an option</option>
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
              </div>
              {helpNote(field)}
              {errorNote(field, value)}
            </div>
          );
        }
        if (field.type === "textarea" || field.type === "list") {
          return (
            <div key={field.name} className={cn(span, field.type === "list" && "sm:col-span-2")}>
              <Label id={id} field={field} />
              <textarea
                id={id}
                required={field.required}
                rows={field.type === "list" ? 3 : 4}
                className={cn(adminInputCls, "min-h-[44px] resize-y leading-relaxed")}
                value={value}
                placeholder={field.placeholder || (field.type === "list" ? "One item per line" : undefined)}
                aria-invalid={Boolean(errorFor(field, value))}
                aria-describedby={describedBy(field, value)}
                onBlur={() => setTouched((s) => ({ ...s, [field.name]: true }))}
                onChange={(e) => onChange(field.name, e.target.value)}
              />
              {helpNote(field)}
              {errorNote(field, value)}
              {field.type === "list" && (
                <p className="mt-1.5 text-xs text-muted-2">Write one item per line.</p>
              )}
            </div>
          );
        }
        return (
          <div key={field.name} className={span}>
            <Label id={id} field={field} />
            <input
              id={id}
              required={field.required}
              type={field.type || "text"}
              inputMode={field.type === "number" || kindOf(field) === "year" ? "numeric" : field.type === "email" ? "email" : field.type === "url" ? "url" : field.type === "tel" ? "tel" : undefined}
              autoComplete={field.type === "email" ? "email" : field.type === "url" ? "url" : field.type === "tel" ? "tel" : "off"}
              min={field.min}
              max={field.max}
              step={field.type === "number" ? 1 : undefined}
              aria-invalid={Boolean(errorFor(field, value))}
              aria-describedby={describedBy(field, value)}
              className={adminInputCls}
              value={value}
              placeholder={field.placeholder}
              onBlur={() => setTouched((s) => ({ ...s, [field.name]: true }))}
              onChange={(e) => onChange(field.name, sanitizeField(field, e.target.value))}
            />
            {helpNote(field)}
            {errorNote(field, value)}
          </div>
        );
      })}
    </div>
  );
}
