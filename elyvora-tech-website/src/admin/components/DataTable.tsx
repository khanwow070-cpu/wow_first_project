import { useState } from "react";
import { ChevronDown, Image as ImageIcon, Star } from "lucide-react";
import type { AdminRow, ColumnConfig } from "../types";
import { displayValue, formatDate, formatShortDate } from "../utils";
import { StatusPill } from "./StatusPill";
import { RowActions } from "./RowActions";

type Props = {
  columns: ColumnConfig[];
  rows: AdminRow[];
  statuses?: string[];
  onView: (row: AdminRow) => void;
  onEdit?: (row: AdminRow) => void;
  onDelete: (row: AdminRow) => void;
  onStatusChange?: (row: AdminRow, status: string) => void;
};

function Thumb({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand" aria-hidden="true">
        <ImageIcon className="h-4 w-4" />
      </span>
    );
  }
  return <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="h-10 w-14 shrink-0 rounded-lg bg-paper object-cover ring-1 ring-line" />;
}

function Cell({ column, row }: { column: ColumnConfig; row: AdminRow }) {
  const value = row[column.key];
  const text = displayValue(value);
  switch (column.render) {
    case "image":
      return (
        <span className="flex min-w-0 items-center gap-3">
          <Thumb src={column.imageKey ? String(row[column.imageKey] || "") : ""} />
          <span className="min-w-0">
            <span className="block max-w-[240px] truncate font-semibold text-charcoal" title={text}>{text || "Untitled"}</span>
            {column.subKey && displayValue(row[column.subKey]) && (
              <span className="block max-w-[240px] truncate text-xs text-muted-2" title={displayValue(row[column.subKey])}>{displayValue(row[column.subKey])}</span>
            )}
          </span>
        </span>
      );
    case "main":
      return (
        <span className="block min-w-0">
          <span className="block max-w-[280px] truncate font-semibold text-charcoal" title={text}>{text || "Untitled"}</span>
          {column.subKey && displayValue(row[column.subKey]) && (
            <span className="block max-w-[280px] truncate text-xs text-muted-2" title={displayValue(row[column.subKey])}>{displayValue(row[column.subKey])}</span>
          )}
        </span>
      );
    case "status":
      return <StatusPill status={text} />;
    case "date":
      return <span className="whitespace-nowrap text-muted">{formatDate(value) || "Not set"}</span>;
    case "shortdate":
      return <span className="whitespace-nowrap text-muted">{formatShortDate(value) || "Not set"}</span>;
    case "rating":
      return (
        <span className="flex items-center gap-1 whitespace-nowrap font-semibold text-charcoal/80">
          <Star className="h-4 w-4 fill-brand text-brand" /> {text || "Not rated"}
        </span>
      );
    case "muted":
      return <span className="block max-w-[220px] truncate text-muted" title={text}>{text || "Not set"}</span>;
    default:
      return <span className="block max-w-[320px] truncate text-muted" title={text}>{text || "Not set"}</span>;
  }
}

export function DataTable({ columns, rows, statuses, onView, onEdit, onDelete, onStatusChange }: Props) {
  return (
    <div className="overflow-x-auto overscroll-x-contain" tabIndex={0} aria-label="Data table, scroll sideways to see more columns">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-paper/70 text-[11px] uppercase tracking-wider text-muted">
            {columns.map((c) => <th key={c.key} scope="col" className="whitespace-nowrap px-4 py-3 font-bold first:pl-5">{c.label}</th>)}
            {statuses && onStatusChange && <th scope="col" className="whitespace-nowrap px-4 py-3 font-bold">Set Status</th>}
            <th scope="col" className="sticky right-0 whitespace-nowrap bg-paper px-4 py-3 pr-5 text-right font-bold shadow-[-8px_0_12px_-8px_rgba(11,16,32,0.25)]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const currentStatus = String(row.status ?? "");
            // Keep an unknown saved status visible instead of letting the
            // select silently display the first option in the list.
            const options = statuses && currentStatus && !statuses.includes(currentStatus)
              ? [currentStatus, ...statuses]
              : statuses || [];
            return (
              <tr key={String(row.id)} className="group border-b border-line/60 transition last:border-0 hover:bg-brand-light/40">
                {columns.map((c) => (
                  <td key={c.key} className="px-4 py-3.5 align-middle first:pl-5"><Cell column={c} row={row} /></td>
                ))}
                {statuses && onStatusChange && (
                  <td className="whitespace-nowrap px-4 py-3.5 align-middle">
                    <span className="relative inline-block">
                      <select
                        aria-label={`Set status${displayValue(row[columns[0]?.key]) ? ` for ${displayValue(row[columns[0].key])}` : ""}`}
                        value={currentStatus}
                        onChange={(e) => onStatusChange(row, e.target.value)}
                        className="min-h-10 appearance-none rounded-lg border border-line bg-white py-2 pl-2.5 pr-8 text-[13px] font-semibold text-charcoal/80 outline-none transition focus:border-brand"
                      >
                        {!currentStatus && <option value="">Select status</option>}
                        {options.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-2" />
                    </span>
                  </td>
                )}
                <td className="sticky right-0 whitespace-nowrap bg-white px-4 py-3.5 pr-5 align-middle shadow-[-8px_0_12px_-8px_rgba(11,16,32,0.25)] group-hover:bg-[#f5f8ff]">
                  <RowActions
                    itemLabel={displayValue(row[columns[0]?.key]) || undefined}
                    onView={() => onView(row)}
                    onEdit={onEdit ? () => onEdit(row) : undefined}
                    onDelete={() => onDelete(row)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
