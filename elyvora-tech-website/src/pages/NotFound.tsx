import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink py-14 sm:py-20 lg:py-36">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-accent lg:text-sm lg:tracking-[0.3em]">404</p>
        <h1 className="font-display mt-3 text-[1.7rem] font-extrabold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:mt-4 lg:text-5xl">
          This page doesn't exist
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-grey sm:text-base lg:mt-4">
          The link may be broken or the page may have moved. Let's get you back to familiar ground.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:mt-9">
          <Link to="/" className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold sm:w-auto lg:py-3.5">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
          <Link to="/contact" className="btn-ghost-dark flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold sm:w-auto lg:py-3.5">
            <ArrowLeft className="h-4 w-4" /> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
