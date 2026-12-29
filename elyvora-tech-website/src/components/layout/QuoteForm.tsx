import { useEffect, useState } from "react";
import { Send, ShieldCheck, Upload } from "lucide-react";
import { postPublic, errorMessage } from "../../lib/api";
import { cn } from "../../lib/cn";
import { BudgetInput, formatCustomBudget } from "../ui/BudgetInput";
import { useServiceOptions } from "../../hooks/usePublicData";

const inputCls = "min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base text-charcoal placeholder:text-muted transition sm:px-3.5 sm:text-sm";
const labelCls = "mb-1 block text-[13px] font-semibold text-charcoal sm:mb-1.5";

export function QuoteForm({ presetService, onSuccess }: { presetService: string; onSuccess: () => void }) {
  const [service, setService] = useState(presetService);
  // Live published services from the admin panel, so a service added
  // there appears in this dropdown automatically.
  const { options: serviceOptions } = useServiceOptions(presetService);
  const [fileName, setFileName] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { if (presetService) setService(presetService); }, [presetService]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const get = (k: string) => String(formData.get(k) || "").trim();
    const budget = formatCustomBudget(get("budget"));
    if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(get("name"))) {
      setSending(false);
      setError("Full Name can contain letters and spaces only.");
      return;
    }
    const phone = get("phone");
    if (phone && (!/^[+()\-\s0-9]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
      setSending(false);
      setError("Enter a valid phone number with 7 to 15 digits.");
      return;
    }
    if (!service) {
      setSending(false);
      setError("Please select a Required Service.");
      return;
    }
    if (!budget) {
      setSending(false);
      setError("Please enter your budget as a positive amount in PKR, for example 150,000.");
      return;
    }
    try {
      await postPublic("/api/public/quotes", {
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        company: get("company"),
        project_type: get("project_type"),
        service,
        budget,
        deadline: get("deadline"),
        message: get("message"),
        attachment: fileName,
      });
      onSuccess();
    } catch (cause) {
      setError(errorMessage(cause, "Could not submit your request. Please make sure the backend is running and try again."));
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="grid gap-3.5 px-4 pb-6 pt-5 sm:grid-cols-2 sm:gap-4 sm:px-8 sm:py-7" onSubmit={handleSubmit}>
      <div><label htmlFor="quote-name" className={labelCls}>Full Name *</label><input id="quote-name" required name="name" autoComplete="name" className={inputCls} /></div>
      <div><label htmlFor="quote-email" className={labelCls}>Email *</label><input id="quote-email" required name="email" type="email" autoComplete="email" className={inputCls} /></div>
      <div><label htmlFor="quote-phone" className={labelCls}>Phone</label><input id="quote-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} /></div>
      <div><label htmlFor="quote-company" className={labelCls}>Company</label><input id="quote-company" name="company" autoComplete="organization" className={inputCls} /></div>
      <div>
        <label htmlFor="quote-type" className={labelCls}>Project Type *</label>
        <select id="quote-type" required name="project_type" className={inputCls} defaultValue="">
          <option value="" disabled>Select project type</option>
          <option>New Project</option><option>Redesign / Rebuild</option><option>Ongoing Support</option><option>Consulting</option>
        </select>
      </div>
      <div>
        <label htmlFor="quote-service" className={labelCls}>Required Service *</label>
        <select id="quote-service" required className={inputCls} value={service} onChange={(e) => setService(e.target.value)}>
          <option value="" disabled>Select a service</option>
          {serviceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="quote-budget" className={labelCls}>Your Budget (PKR) *</label>
        <BudgetInput id="quote-budget" required className={inputCls} />
      </div>
      <div>
        <label htmlFor="quote-deadline" className={labelCls}>Deadline</label>
        <select id="quote-deadline" name="deadline" className={inputCls} defaultValue="">
          <option value="" disabled>Select timeline</option>
          <option>ASAP</option><option>1 to 2 months</option><option>3 to 6 months</option><option>Flexible</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="quote-message" className={labelCls}>Project Details *</label>
        <textarea id="quote-message" required name="message" rows={4} placeholder="Describe your goals, features, timeline and anything else that helps us understand your project..." className={cn(inputCls, "min-h-24 resize-y leading-relaxed sm:min-h-28")} />
      </div>
      <div className="sm:col-span-2">
        <span className={labelCls}>Attach Files <span className="font-normal text-muted">(brief, wireframes, docs. Optional)</span></span>
        <label className="flex min-h-11 cursor-pointer flex-wrap items-center justify-center gap-2 rounded-lg border border-dashed border-line bg-paper px-3.5 py-3.5 text-center text-[13px] sm:px-4 sm:py-4 sm:text-sm font-medium text-muted transition hover:border-brand hover:bg-brand-light hover:text-brand focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
          <Upload className="h-4 w-4 shrink-0" />
          {fileName ? `${fileName} (only the file count is sent)` : "Choose files to attach"}
          <input type="file" multiple className="sr-only" onChange={(e) => setFileName(e.target.files?.length ? `${e.target.files.length} file(s) selected` : "")} />
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> Your information is confidential & NDA-protected.</p>
        <span className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
          {error && <span role="alert" className="break-words rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-semibold text-red-700">{error}</span>}
          <button type="submit" disabled={sending} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60 sm:w-auto sm:px-8 sm:py-3.5">
            {sending ? "Submitting…" : "Submit Request"} <Send className="h-4 w-4" />
          </button>
        </span>
      </div>
    </form>
  );
}
