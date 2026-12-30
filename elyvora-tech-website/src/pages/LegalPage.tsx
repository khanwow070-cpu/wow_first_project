import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

// Document layout: header, a sticky section index on wide screens, and
// the policy text in a comfortable reading column.
export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container">
          <p className="ely-eyebrow">{eyebrow}</p>
          <h1 className="ely-h1 mt-5 max-w-3xl break-words">{title}</h1>
          <p className="ely-lead mt-6 max-w-2xl">{intro}</p>
          <p className="ely-meta mt-8 font-semibold uppercase tracking-[0.12em]">Last updated: {updated}</p>
        </div>
      </section>

      <section className="ely-section ely-section-top-tight bg-white">
        <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-20">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="ely-meta font-bold uppercase tracking-[0.12em]">On this page</p>
            <ol className="mt-4 space-y-2.5 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#section-${i + 1}`} className="text-[#344054] transition-colors hover:text-[var(--color-action)]">
                    <span className="ely-index mr-2">{String(i + 1).padStart(2, "0")}</span>{s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="ely-legal min-w-0 max-w-3xl">
            <p className="text-[1.0625rem] leading-[1.8] text-[#344054]">
              ElyvoraTech is a software house at Hazara University. We build websites, mobile applications, custom software, AI features, cloud solutions and security-focused digital products. If anything here is unclear, please reach us through the{" "}
              <Link to="/contact" className="font-semibold text-[var(--color-action)] underline-offset-4 hover:underline">contact form</Link> on this website.
            </p>

            {sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-28">
                <h2>
                  <span className="mr-2 text-[var(--color-action)]">{index + 1}.</span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 break-words">{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="mt-4">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="break-words">{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {children}

            <div className="ely-dark mt-16 rounded-[var(--radius-md)] p-7 sm:p-9">
              <h2 className="ely-h3">Questions about this page?</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[#C9D2E3]">Send us a message through the contact form and mention the page name. We will reply as soon as we can.</p>
              <Link to="/contact" className="ely-btn ely-btn-primary mt-6">Contact ElyvoraTech <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
