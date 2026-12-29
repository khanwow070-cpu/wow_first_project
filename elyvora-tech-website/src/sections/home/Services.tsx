import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicServices } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";

const featuredOrder = [
  "web-development",
  "app-development",
  "custom-software-development",
  "ai-and-automation",
  "ui-ux-design",
  "e-commerce-development",
  "cloud-services",
  "seo",
];

export function Services() {
  const { services } = usePublicServices();
  const featured = [...services]
    .sort((a, b) => {
      const ai = featuredOrder.indexOf(a.slug);
      const bi = featuredOrder.indexOf(b.slug);
      return (ai === -1 ? featuredOrder.length : ai) - (bi === -1 ? featuredOrder.length : bi);
    })
    .slice(0, 6);

  return (
    <section id="services" className="ely-section bg-white">
      <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <p className="ely-eyebrow">Our services</p>
            <h2 className="ely-h2 mt-5">Services for your product and business</h2>
            <p className="ely-body mt-5 max-w-md">
              Choose one service, or combine design, development and support into one clear project plan with agreed milestones.
            </p>
            <Link to="/services" className="ely-btn ely-btn-outline mt-8">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div>
          {featured.length > 0 ? (
            <ol className="border-t border-line">
              {featured.map((s, i) => (
                <li key={s.slug} className="group border-b border-line">
                  <Reveal delay={Math.min(i, 4) * 0.05}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="grid gap-3 py-7 transition-colors sm:grid-cols-[3.5rem_1fr_auto] sm:items-start sm:gap-6 sm:py-8"
                    >
                      <span className="font-display text-sm font-bold tabular-nums text-muted transition-colors group-hover:text-[var(--color-action)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="ely-h3 block transition-colors group-hover:text-[var(--color-action)]">{s.title}</span>
                        {s.tagline && <span className="mt-1 block text-sm font-semibold text-[var(--color-action)]">{s.tagline}</span>}
                        <span className="ely-body mt-2 block max-w-xl text-[0.95rem] leading-relaxed">{s.description}</span>
                      </span>
                      <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-[var(--color-heading)] transition-all group-hover:border-[var(--color-action)] group-hover:bg-[var(--color-action)] group-hover:text-white sm:flex">
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        <span className="sr-only">Learn more about {s.title}</span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          ) : (
            <div className="border-y border-line py-10">
              <p className="ely-h3">Services will be listed here</p>
              <p className="ely-body mt-2">Published services appear automatically. Contact us to discuss your project in the meantime.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
