import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/layout/index";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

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
      <PageHero eyebrow={eyebrow} title={title} sub={intro} />
      <section className="bg-paper py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <article className="break-words rounded-xl border border-line bg-white p-4 shadow-card sm:p-7 lg:rounded-2xl lg:p-10">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand">
              Last updated: {updated}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px] lg:mt-4">
              ElyvoraTech is a software house at Hazara University. We build websites,
              mobile applications, custom software, AI features, cloud solutions and security
              focused digital products. This page explains the rules that apply when you use
              this website or work with us. If anything here is unclear, please reach us
              through the{" "}
              <Link to="/contact" className="font-semibold text-brand hover:underline">
                contact form
              </Link>{" "}
              on this website.
            </p>

            {sections.map((section, index) => (
              <div key={section.heading} className="mt-7 sm:mt-8 lg:mt-10">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-charcoal sm:text-xl lg:text-2xl">
                  <span className="mr-2 text-brand">{index + 1}.</span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px] lg:mt-3">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-brand sm:text-[15px] lg:mt-3 lg:space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {children}

            <div className="mt-8 rounded-2xl bg-ink p-5 sm:mt-10 sm:p-6 lg:mt-12 lg:p-8">
              <h2 className="font-display text-lg font-extrabold text-white">Questions about this page?</h2>
              <p className="mt-2 text-sm leading-relaxed text-grey">
                Send us a message through the contact form and mention the page name in your
                message. We will reply as soon as we can.
              </p>
              <Link
                to="/contact"
                className="btn-primary mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold sm:w-auto lg:mt-5"
              >
                Contact ElyvoraTech
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
