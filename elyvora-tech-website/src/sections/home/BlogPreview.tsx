import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicBlog } from "../../hooks/usePublicData";
import { BlogCard } from "../../components/cards/BlogCard";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function BlogPreview() {
  const { blogPosts } = usePublicBlog();
  return (
    <section className="border-t border-line bg-[#f7f8fa] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
          <SectionHeading align="left" eyebrow="Articles" title="Useful notes on software and digital products" sub="Practical guidance from the ElyvoraTech team on planning, design, development and growth." />
          <Reveal className="w-full sm:w-auto">
            <Link to="/blog" className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto">
              View All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        {blogPosts.length === 0 && (
          <div className="mt-7 rounded-lg border border-dashed border-line bg-white p-6 text-center sm:p-10 lg:mt-10 lg:p-14">
            <p className="font-display text-lg font-bold text-charcoal">Insights from ElyvoraTech</p>
            <p className="mt-1 text-sm text-muted">For project advice and technology guidance, contact our team.</p>
          </div>
        )}
        {blogPosts.length > 0 && (
          <div className="row row-cols-1 row-cols-md-3 g-4 mt-7 [--bs-gutter-x:0.75rem] [--bs-gutter-y:0.75rem] lg:mt-10 lg:[--bs-gutter-x:1.5rem] lg:[--bs-gutter-y:1.5rem]">
            {blogPosts.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08} className="col"><BlogCard p={p} /></Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
