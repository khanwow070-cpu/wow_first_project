import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const quickLinks = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Technologies", to: "/technologies" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function NotFound() {
  return (
    <section className="ely-section bg-white">
      <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
        <div>
          <p className="ely-index text-[var(--color-action)]">Error 404</p>
          <h1 className="ely-h1 mt-5">This page doesn't exist.</h1>
          <p className="ely-lead mt-6 max-w-xl">The link may be broken or the page may have moved. Start again from the home page, or choose a section below.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="ely-btn ely-btn-primary"><ArrowLeft className="h-4 w-4 rotate-0" aria-hidden="true" /> Back to home</Link>
            <Link to="/contact" className="ely-btn ely-btn-outline">Contact us</Link>
          </div>
        </div>
        <nav aria-label="Useful pages" className="border-t-2 border-[var(--color-heading)]">
          <ul className="divide-y divide-line">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="group flex items-center justify-between py-5 font-display text-[1.15rem] font-bold text-[var(--color-heading)] transition-colors hover:text-[var(--color-action)]">
                  {l.label}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
