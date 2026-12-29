import { AlertTriangle, Inbox, Loader2, RefreshCw } from "lucide-react";

export function LoadingState({ label = "Loading\u2026" }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 px-6 py-16 text-sm font-medium text-muted">
      <Loader2 className="h-5 w-5 shrink-0 animate-spin text-brand" /> {label}
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand">
        <Inbox className="h-6 w-6" />
      </span>
      <p className="max-w-sm break-words text-sm font-medium text-muted">{text}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">
        <AlertTriangle className="h-6 w-6 text-red-500" />
      </span>
      <p className="max-w-md break-words text-sm font-semibold text-charcoal">{message}</p>
      <p className="max-w-md text-xs leading-relaxed text-muted">
        The admin API could not be reached. Start the backend (npm run api) and try again. The public website keeps working from its saved content meanwhile.
      </p>
      <button type="button" onClick={onRetry} className="btn-primary mt-1 flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold">
        <RefreshCw className="h-4 w-4" /> Retry
      </button>
    </div>
  );
}
