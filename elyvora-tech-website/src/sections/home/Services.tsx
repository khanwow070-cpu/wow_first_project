import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePublicServices } from "../../hooks/usePublicData";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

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
    .slice(0, 8);
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Services" title="Services for your product and business" sub="Choose one service or combine design, development and support into one clear project plan." />
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 mt-8 [--bs-gutter-x:1rem] [--bs-gutter-y:1rem] sm:mt-10 lg:mt-12 lg:[--bs-gutter-x:1.25rem] lg:[--bs-gutter-y:1.25rem]">
          {featured.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.07} className="col">
              <div className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition hover:border-[#b9cbe8] lg:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-light text-brand lg:h-12 lg:w-12">
                  <DynIcon name={s.icon} className="h-[22px] w-[22px]" />
                </span>
                <h3 className="font-display mt-4 break-words text-base font-bold text-charcoal lg:mt-5 lg:text-[17px]">{s.title}</h3>
                {s.tagline && <p className="mt-1 break-words text-[13px] font-semibold text-brand">{s.tagline}</p>}
                <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-muted lg:mt-2.5 lg:line-clamp-3 lg:text-sm">{s.description}</p>
                <Link to={`/services/${s.slug}`} aria-label={`Learn more about ${s.title}`} className="mt-3 flex min-h-11 items-center gap-1.5 self-start lg:mt-5 text-sm font-semibold text-charcoal transition group-hover:text-brand">
                  Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        {services.length === 0 && (
          <div className="mt-8 rounded-lg border border-dashed border-line bg-white p-6 text-center sm:p-10 lg:mt-12 lg:p-14">
            <p className="font-display text-lg font-bold text-charcoal">No services published yet</p>
            <p className="mt-1 text-sm text-muted">Services will be listed here once they are published. Contact us to discuss your project.</p>
          </div>
        )}
        <Reveal className="mt-7 text-center lg:mt-10">
          <Link to="/services" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto">
            Explore All Services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
