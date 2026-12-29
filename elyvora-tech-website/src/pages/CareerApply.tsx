import { useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, CheckCircle2, Clock3, MapPin, Search, Send, Sparkles, Upload } from "lucide-react";
import { PageHero } from "../components/layout/index";
import { usePublicJobs } from "../hooks/usePublicData";
import { API_BASE } from "../lib/api";

type Values = { name: string; email: string; phone: string; portfolio: string; cover_letter: string };
type ApplicationStatus = {
  found: true;
  status: string;
  job_title: string | null;
  applied_at: string | null;
  updated_at: string | null;
};

const STATUS_COPY: Record<string, { label: string; message: string; pill: string }> = {
  New: {
    label: "Application received",
    message: "We have received your application. Our team will review it and update this status as it moves forward.",
    pill: "bg-brand-light text-brand ring-brand/25",
  },
  Reviewing: {
    label: "Under review",
    message: "Our team is reviewing your application. Please check back here for the next update.",
    pill: "bg-brand-light text-brand ring-brand/25",
  },
  "In Progress": {
    label: "In Progress",
    message: "Your application is moving through our hiring process. We will update this status as it progresses.",
    pill: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  Shortlisted: {
    label: "Shortlisted",
    message: "Good news. You have been shortlisted for this position. Our team will contact you with the next steps.",
    pill: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  },
  Interview: {
    label: "Interview stage",
    message: "Your application has reached the interview stage. Our team will contact you to arrange the interview.",
    pill: "bg-brand-light text-brand ring-brand/25",
  },
  Selected: {
    label: "Selected",
    message: "Congratulations. You have been selected for this position. Our team will contact you with the next steps.",
    pill: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  Rejected: {
    label: "Not selected",
    message: "Thank you for applying. We will not be moving forward with your application for this position, and we wish you well in your search.",
    pill: "bg-red-50 text-red-700 ring-red-200",
  },
};

function formatStatusDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
const empty: Values = { name: "", email: "", phone: "", portfolio: "", cover_letter: "" };
const inputCls = "min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base text-charcoal outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/25 sm:px-3.5 sm:text-sm";
const labelCls = "mb-1 block text-[13px] font-semibold text-charcoal sm:mb-1.5";
const errorCls = "mt-1.5 break-words text-[12.5px] font-semibold text-red-600";

function validate(values: Values, resume: File | null) {
  const errors: Partial<Record<keyof Values | "resume", string>> = {};
  if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(values.name.trim())) errors.name = "Full Name can contain letters and spaces only.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.phone.trim()) {
    const digits = values.phone.replace(/\D/g, "");
    if (!/^[+()\-\s0-9]+$/.test(values.phone) || digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number with 7 to 15 digits.";
  }
  if (values.portfolio.trim()) {
    try {
      const url = new URL(values.portfolio.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("protocol");
    } catch { errors.portfolio = "Portfolio Link must start with https://."; }
  }
  if (values.cover_letter.trim().length < 20) errors.cover_letter = "Cover Letter must be at least 20 characters.";
  if (!resume) errors.resume = "Upload your resume in PDF, DOC or DOCX format.";
  else if (!/\.(pdf|doc|docx)$/i.test(resume.name)) errors.resume = "Resume must be a PDF, DOC or DOCX file.";
  else if (resume.size > 5 * 1024 * 1024) errors.resume = "Resume is too large. Maximum size is 5 MB.";
  return errors;
}

export default function CareerApply() {
  const { id = "" } = useParams();
  const { jobs, loading } = usePublicJobs();
  const job = useMemo(() => jobs.find((item) => item.id === id), [jobs, id]);
  const [values, setValues] = useState<Values>(empty);
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Values | "resume", string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [duplicate, setDuplicate] = useState(false);
  const [applied, setApplied] = useState(false);
  const [statusEmail, setStatusEmail] = useState("");
  const [statusError, setStatusError] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<ApplicationStatus | null>(null);
  const [statusNotFound, setStatusNotFound] = useState(false);
  const statusEmailRef = useRef<HTMLInputElement>(null);
  const statusHeadingRef = useRef<HTMLHeadingElement>(null);

  function update(field: keyof Values, value: string) {
    const next = field === "name" ? value.replace(/[0-9]/g, "") : value;
    setValues((prev) => ({ ...prev, [field]: next }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function checkStatus(emailToCheck: string) {
    if (checkingStatus || !/^\d+$/.test(id)) return;
    const email = emailToCheck.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatusError("Enter a valid email address.");
      setStatusNotFound(false);
      statusEmailRef.current?.focus();
      return;
    }
    setCheckingStatus(true);
    setStatusError("");
    setStatusNotFound(false);
    try {
      const response = await fetch(`${API_BASE}/api/public/applications/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_id: job?.id ?? id, email }),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data && typeof data === "object" && "error" in data ? String((data as { error: unknown }).error) : "Could not check your application status. Please try again.");
      }
      if (data && typeof data === "object" && (data as { found?: unknown }).found === true) {
        setApplicationStatus(data as ApplicationStatus);
        setDuplicate(false);
        setSubmitError("");
        requestAnimationFrame(() => statusHeadingRef.current?.focus());
      } else {
        setApplicationStatus(null);
        setStatusNotFound(true);
      }
    } catch (cause) {
      setStatusError(cause instanceof Error ? cause.message : "Could not check your application status. Please make sure the backend is running and try again.");
    } finally {
      setCheckingStatus(false);
    }
  }

  function checkAnotherEmail() {
    setApplicationStatus(null);
    setStatusNotFound(false);
    setStatusError("");
    setStatusEmail("");
    requestAnimationFrame(() => statusEmailRef.current?.focus());
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!job || submitting) return;
    const nextErrors = validate(values, resume);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    setDuplicate(false);
    try {
      const body = new FormData();
      body.set("name", values.name.trim());
      body.set("email", values.email.trim());
      body.set("phone", values.phone.trim());
      body.set("portfolio", values.portfolio.trim());
      body.set("cover_letter", values.cover_letter.trim());
      body.set("job_id", job.id);
      body.set("job_title", job.title);
      if (resume) body.set("resume", resume);
      const response = await fetch(`${API_BASE}/api/public/applications`, { method: "POST", body });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message = data && typeof data === "object" && "error" in data ? String((data as { error: unknown }).error) : "Could not submit your application. Please try again.";
        if (response.status === 409) {
          // Already applied with this email for this position. Point
          // the applicant at the status check below with their email
          // ready to check.
          setDuplicate(true);
          setSubmitError(message);
          setStatusEmail(values.email.trim());
          setStatusError("");
          setStatusNotFound(false);
          requestAnimationFrame(() => {
            statusEmailRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
            statusEmailRef.current?.focus({ preventScroll: true });
          });
          return;
        }
        throw new Error(message);
      }
      setApplied(true);
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    } catch (cause) {
      setSubmitError(cause instanceof Error ? cause.message : "Could not submit your application. Please make sure the backend is running and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <><PageHero eyebrow="Careers" title="Application Form" sub="Loading the selected position." /><section className="bg-paper pb-24 pt-14 text-center text-sm font-semibold text-muted sm:py-20">Loading position...</section></>;
  }

  if (!job) {
    return (
      <>
        <PageHero eyebrow="Careers" title="Position not available" sub="This position may have closed or the link may be incorrect." />
        <section className="bg-paper pb-24 pt-10 sm:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <p className="text-sm leading-relaxed text-muted">Please return to Open Positions and choose a current role.</p>
            <Link to="/careers" className="btn-primary mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold"><ArrowLeft className="h-4 w-4" /> Back to Careers</Link>
            {/* Applicants can still check their status after the
                position closes or is drafted in the admin panel. */}
            <div className="mt-7 rounded-2xl border border-line bg-white p-5 text-left shadow-card sm:mt-10 sm:p-8">
              <h2 className="font-display text-lg font-extrabold leading-snug text-charcoal sm:text-xl">Already applied? Check your status</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">Enter the email you applied with and we will show the current status of your application for this position.</p>
              {applicationStatus ? (
                <div aria-live="polite" className="mt-5">
                  <p className="text-sm font-semibold text-charcoal">{(STATUS_COPY[applicationStatus.status]?.label) || applicationStatus.status}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{STATUS_COPY[applicationStatus.status]?.message || "Our team will update this status as your application moves forward."}</p>
                  {applicationStatus.job_title && <p className="mt-2 text-sm text-muted">Position: <span className="font-semibold text-charcoal">{applicationStatus.job_title}</span></p>}
                  <button type="button" onClick={checkAnotherEmail} className="btn-primary mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"><Search className="h-4 w-4" /> Check another email</button>
                </div>
              ) : (
                <form noValidate className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start" onSubmit={(event) => { event.preventDefault(); void checkStatus(statusEmail); }}>
                  <div className="min-w-0 flex-1">
                    <label htmlFor="closed-status-email" className={labelCls}>Email</label>
                    <input ref={statusEmailRef} id="closed-status-email" value={statusEmail} onChange={(e) => { setStatusEmail(e.target.value); setStatusError(""); setStatusNotFound(false); }} type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
                    {statusError && <p role="alert" className={errorCls}>{statusError}</p>}
                  </div>
                  <button type="submit" disabled={checkingStatus} className="btn-primary flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:mt-6">
                    {checkingStatus ? "Checking..." : "Check Status"} <Search className="h-4 w-4" />
                  </button>
                </form>
              )}
              {statusNotFound && <p role="status" className="mt-4 rounded-xl border border-line bg-paper px-4 py-3 text-[13px] font-semibold text-ink">No application found for this email for this position. Please check the email address.</p>}
            </div>
          </div>
        </section>
      </>
    );
  }

  const statusCopy = applicationStatus
    ? STATUS_COPY[applicationStatus.status] ?? {
        label: applicationStatus.status || "Application received",
        message: "Our team will update this status as your application moves forward.",
        pill: "bg-brand-light text-brand ring-brand/25",
      }
    : null;

  return (
    <>
      <PageHero eyebrow="Apply Now" title={job.title} sub="Complete the application form below. Your application will go directly to the ElyvoraTech admin panel for this exact position.">
        <div className="mt-5 flex flex-wrap gap-2 text-[12px] font-semibold text-charcoal sm:mt-7 sm:gap-3 sm:text-[13px]">
          <span className="inline-flex max-w-full items-center gap-2 break-words rounded-full border border-line bg-white px-3 py-1.5 sm:px-4 sm:py-2"><Briefcase className="h-4 w-4 shrink-0 text-brand" />{job.department || "ElyvoraTech"}</span>
          <span className="inline-flex max-w-full items-center gap-2 break-words rounded-full border border-line bg-white px-3 py-1.5 sm:px-4 sm:py-2"><MapPin className="h-4 w-4 shrink-0 text-brand" />{job.location || "Hazara University"}</span>
          <span className="inline-flex max-w-full items-center gap-2 break-words rounded-full border border-line bg-white px-3 py-1.5 sm:px-4 sm:py-2"><Clock3 className="h-4 w-4 shrink-0 text-brand" />{job.type}{job.experience ? ` · ${job.experience}` : ""}</span>
        </div>
      </PageHero>

      <section className="bg-paper pb-24 pt-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:gap-6 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="card-lift h-fit rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
            <span className="section-eyebrow">Position Details</span>
            <h2 className="font-display mt-2 break-words text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">{job.title}</h2>
            {job.description && <p className="mt-3 line-clamp-4 text-[13.5px] leading-relaxed text-muted sm:mt-4 sm:line-clamp-none sm:text-sm">{job.description}</p>}
            {job.responsibilities.length > 0 && (
              <div className="mt-5 sm:mt-6">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal">Responsibilities</h3>
                <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
                  {job.responsibilities.map((item) => <li key={item} className="flex min-w-0 items-start gap-2 text-[13px] leading-relaxed text-muted sm:text-[13.5px]"><Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />{item}</li>)}
                </ul>
              </div>
            )}
            {job.skills.length > 0 && (
              <div className="mt-5 sm:mt-6">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal">Required Skills</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">{job.skills.map((skill) => <span key={skill} className="max-w-full break-words rounded-md bg-ink px-2 py-1 text-[11.5px] font-semibold text-white sm:px-2.5 sm:py-1.5 sm:text-[12px]">{skill}</span>)}</div>
              </div>
            )}
            <Link to="/careers" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline sm:mt-7"><ArrowLeft className="h-4 w-4" /> Back to Open Positions</Link>
          </aside>

          <div className="card-lift rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
            {applied ? (
              <div className="py-6 text-center sm:py-10">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light sm:h-16 sm:w-16"><CheckCircle2 className="h-8 w-8 text-brand" /></span>
                <h2 className="font-display mt-4 text-xl font-extrabold text-charcoal sm:mt-5 sm:text-2xl">Application sent successfully</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">Thanks for applying for <span className="font-semibold text-charcoal">{job.title}</span>. We review every application and will reply as soon as we can. You can check your application status below with the email you applied with.</p>
                <Link to="/careers" className="btn-primary mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold sm:w-auto">Back to Careers</Link>
              </div>
            ) : applicationStatus && statusCopy ? (
              <div aria-live="polite">
                <span className="section-eyebrow">Application Status</span>
                <h2 ref={statusHeadingRef} tabIndex={-1} className="font-display mt-2 text-xl font-extrabold text-charcoal outline-none sm:text-2xl">Your application status</h2>
                <span className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold leading-none ring-1 ${statusCopy.pill}`}>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  {statusCopy.label}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted">{statusCopy.message}</p>
                <dl className="mt-5 space-y-2.5 rounded-xl border border-line bg-paper px-3.5 py-3.5 text-sm sm:mt-6 sm:space-y-3 sm:px-4 sm:py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <dt className="font-semibold text-charcoal">Position</dt>
                    <dd className="min-w-0 break-words text-right text-muted">{applicationStatus.job_title || job.title}</dd>
                  </div>
                  {formatStatusDate(applicationStatus.applied_at) && (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <dt className="font-semibold text-charcoal">Applied on</dt>
                      <dd className="text-muted">{formatStatusDate(applicationStatus.applied_at)}</dd>
                    </div>
                  )}
                  {formatStatusDate(applicationStatus.updated_at) && (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <dt className="font-semibold text-charcoal">Last updated</dt>
                      <dd className="text-muted">{formatStatusDate(applicationStatus.updated_at)}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={checkAnotherEmail} className="btn-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold sm:w-auto">
                    <Search className="h-4 w-4" /> Check another email
                  </button>
                  <Link to="/careers" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3 text-sm font-bold text-brand hover:underline sm:w-auto"><ArrowLeft className="h-4 w-4" /> Back to Careers</Link>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={submit}>
                <span className="section-eyebrow">Application Form</span>
                <h2 className="font-display mt-2 break-words text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">Apply for {job.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">Fields marked with * are required.</p>
                <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label htmlFor="apply-name" className={labelCls}>Full Name *</label>
                    <input id="apply-name" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "apply-name-error" : undefined} value={values.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" placeholder="Your full name" className={inputCls} />
                    {errors.name && <p id="apply-name-error" role="alert" className={errorCls}>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="apply-email" className={labelCls}>Email *</label>
                    <input id="apply-email" aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "apply-email-error" : undefined} value={values.email} onChange={(e) => update("email", e.target.value)} type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
                    {errors.email && <p id="apply-email-error" role="alert" className={errorCls}>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="apply-phone" className={labelCls}>Phone</label>
                    <input id="apply-phone" aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "apply-phone-error" : undefined} value={values.phone} onChange={(e) => update("phone", e.target.value)} type="tel" autoComplete="tel" placeholder="+92 300 1234567" className={inputCls} />
                    {errors.phone && <p id="apply-phone-error" role="alert" className={errorCls}>{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="apply-portfolio" className={labelCls}>Portfolio Link</label>
                    <input id="apply-portfolio" aria-invalid={errors.portfolio ? true : undefined} aria-describedby={errors.portfolio ? "apply-portfolio-error" : undefined} value={values.portfolio} onChange={(e) => update("portfolio", e.target.value)} type="url" placeholder="https://yourportfolio.com" className={inputCls} />
                    {errors.portfolio && <p id="apply-portfolio-error" role="alert" className={errorCls}>{errors.portfolio}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="apply-cover" className={labelCls}>Cover Letter *</label>
                    <textarea id="apply-cover" aria-invalid={errors.cover_letter ? true : undefined} aria-describedby={errors.cover_letter ? "apply-cover-error" : undefined} value={values.cover_letter} onChange={(e) => update("cover_letter", e.target.value)} rows={6} placeholder="Tell us about your experience, your proudest project, and why you are a great fit for ElyvoraTech." className={`${inputCls} resize-y`} />
                    {errors.cover_letter && <p id="apply-cover-error" role="alert" className={errorCls}>{errors.cover_letter}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <span className={labelCls}>Upload Resume *</span>
                    <label className="flex min-h-14 cursor-pointer flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-paper px-3.5 py-3.5 text-center text-[13px] font-semibold text-muted sm:px-4 sm:py-4 sm:text-sm transition hover:border-brand hover:text-brand focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
                      <Upload className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 break-all">{resume ? resume.name : "Choose Resume (PDF, DOC or DOCX, maximum 5 MB)"}</span>
                      <input type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" onChange={(e) => { setResume(e.target.files?.[0] ?? null); setErrors((prev) => ({ ...prev, resume: undefined })); }} />
                    </label>
                    {errors.resume && <p id="apply-resume-error" role="alert" className={errorCls}>{errors.resume}</p>}
                  </div>
                </div>
                {submitError && (
                  <div role="alert" className="mt-5 break-words rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700">
                    <p>{submitError}</p>
                    {duplicate && (
                      <button type="button" onClick={() => void checkStatus(values.email)} disabled={checkingStatus} className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2 text-[13px] font-bold text-brand ring-1 ring-brand/30 transition hover:ring-brand disabled:cursor-not-allowed disabled:opacity-60">
                        <Search className="h-4 w-4" /> {checkingStatus ? "Checking..." : "Check your application status"}
                      </button>
                    )}
                  </div>
                )}
                <button type="submit" disabled={submitting} className="btn-primary mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:mt-6 sm:px-6 sm:py-3.5">
                  {submitting ? "Submitting Application..." : "Submit Application"} <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="mt-7 border-t border-line pt-6 sm:mt-8 sm:pt-7">
              <h2 className="font-display text-lg font-extrabold leading-snug text-charcoal sm:text-xl">Already applied? Check your status</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">Enter the email you applied with for {job.title} and we will show the current status of your application.</p>
              <form
                noValidate
                className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start"
                onSubmit={(event) => {
                  event.preventDefault();
                  void checkStatus(statusEmail);
                }}
              >
                <div className="min-w-0 flex-1">
                  <label htmlFor="status-email" className={labelCls}>Email</label>
                  <input
                    ref={statusEmailRef}
                    id="status-email"
                    value={statusEmail}
                    onChange={(e) => {
                      setStatusEmail(e.target.value);
                      setStatusError("");
                      setStatusNotFound(false);
                    }}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={statusError ? true : undefined}
                    aria-describedby={statusError ? "status-email-error" : undefined}
                    className={inputCls}
                  />
                  {statusError && <p id="status-email-error" role="alert" className={errorCls}>{statusError}</p>}
                </div>
                <button type="submit" disabled={checkingStatus} className="btn-primary flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:mt-6">
                  {checkingStatus ? "Checking..." : "Check Status"} <Search className="h-4 w-4" />
                </button>
              </form>
              {statusNotFound && (
                <p role="status" className="mt-4 rounded-xl border border-line bg-paper px-4 py-3 text-[13px] font-semibold text-ink">
                  No application found for this email for {job.title}. Please check the email address, or apply using the application form on this page.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
