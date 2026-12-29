import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, ExternalLink, Mail, MapPin } from "lucide-react";
import { usePublicBlog, usePublicServices, usePublicTeam, usePublicTechnologies } from "../hooks/usePublicData";
import { usePublicProjects } from "../hooks/usePublicProjects";
import { CTASection, useQuote } from "../components/layout/index";
import { DynIcon, GithubIcon, LinkedinIcon, Reveal } from "../components/ui/index";
import { BlogCard } from "../components/cards/BlogCard";
import { ProjectCard } from "../components/cards/ProjectCard";
import { TeamCard } from "../components/cards/TeamCard";
import { slugifyText } from "../lib/mappers";

function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-charcoal transition hover:border-brand hover:text-brand sm:px-4 sm:text-sm">
      <ArrowLeft className="h-4 w-4 shrink-0" /> <span className="break-words">{label}</span>
    </Link>
  );
}

/* Solid dark hero for every detail page. Cover images are shown in the
   page body (blog and project) and never behind this text, so titles
   stay readable whatever image an admin uploads. */
function DetailHero({ eyebrow, title, sub, backTo, backLabel, children }: {
  eyebrow: string; title: string; sub?: string; backTo: string; backLabel: string; children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line bg-paper pb-8 pt-8 sm:pb-14 sm:pt-14">
      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 max-w-4xl flex-col items-start">
          <div className="w-full"><BackLink to={backTo} label={backLabel} /></div>
          {eyebrow && (
            <div className="mt-5 sm:mt-8">
              <span className="inline-flex max-w-full items-center break-words rounded-full bg-brand-light px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className="font-display mt-3 max-w-full break-words text-[24px] font-extrabold leading-[1.18] text-ink [overflow-wrap:anywhere] sm:mt-4 sm:text-4xl sm:leading-[1.12] lg:text-5xl">{title}</h1>
          {sub && <p className="mt-2.5 max-w-3xl break-words text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">{sub}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

function NotFoundDetail({ backTo, label }: { backTo: string; label: string }) {
  return (
    <section className="bg-paper px-4 pb-24 pt-10 sm:px-6 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-line bg-white p-6 text-center shadow-card sm:p-14">
        <h1 className="font-display text-xl font-extrabold text-charcoal sm:text-2xl">This page is not available yet</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">It may still be in draft, or the link has changed. Browse the full list instead.</p>
        <Link to={backTo} className="btn-primary mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold">
          <ArrowLeft className="h-4 w-4" /> {label}
        </Link>
      </div>
    </section>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blogPosts, loading } = usePublicBlog();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return loading ? <DetailHero eyebrow="Blog" title="Loading article" backTo="/blog" backLabel="Back to Blog" /> : <NotFoundDetail backTo="/blog" label="Back to Blog" />;
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 3);
  return (
    <>
      <DetailHero eyebrow={post.category} title={post.title} sub={post.excerpt} backTo="/blog" backLabel="Back to Blog">
        <div className="mt-5 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-line pt-4 text-[13px] text-muted sm:mt-7 sm:gap-x-6 sm:gap-y-3 sm:pt-6 sm:text-sm">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-bold text-white">{post.author.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}</span>
            <span className="min-w-0"><span className="block break-words font-bold text-ink">{post.author}</span>{post.authorRole && <span className="block break-words text-[12.5px] text-muted">{post.authorRole}</span>}</span>
          </span>
          {post.date && <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 shrink-0 text-brand" />{post.date}</span>}
          {post.readTime && <span className="flex items-center gap-1.5"><Clock3 className="h-4 w-4 shrink-0 text-brand" />{post.readTime}</span>}
        </div>
      </DetailHero>
      <article className="bg-white py-8 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {post.image && <img src={post.image} alt={post.title} className="mb-6 aspect-[16/9] w-full rounded-2xl bg-paper object-cover shadow-card sm:mb-10 sm:rounded-3xl" />}
          {post.blocks.length === 0 && <p className="text-[16px] leading-relaxed text-muted">{post.excerpt}</p>}
          {post.blocks.map((block, i) => {
            if (block.type === "heading") {
              return block.level === 3
                ? <h3 key={block.id || i} className="font-display mb-2.5 mt-6 break-words text-lg font-extrabold leading-snug text-charcoal sm:mb-3 sm:mt-8 sm:text-xl">{block.text}</h3>
                : <h2 key={block.id || i} className="font-display mb-3 mt-7 break-words text-[1.35rem] font-extrabold leading-tight text-charcoal sm:mb-4 sm:mt-10 sm:text-3xl">{block.text}</h2>;
            }
            if (block.type === "quote") return (
              <blockquote key={block.id || i} className="my-6 rounded-r-2xl border-l-4 border-brand bg-paper px-4 py-4 text-[15px] font-medium italic leading-relaxed text-charcoal sm:my-8 sm:px-6 sm:py-5 sm:text-[17px]">{block.text}</blockquote>
            );
            if (block.type === "list") return (
              <ul key={block.id || i} className="my-5 space-y-2 sm:my-6 sm:space-y-2.5">
                {(block.items || []).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-muted sm:text-[15.5px]"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" />{item}</li>
                ))}
              </ul>
            );
            if (block.type === "image" && block.src) return (
              <figure key={block.id || i} className="my-6 sm:my-8">
                <img src={block.src} alt={block.caption || post.title} loading="lazy" className="w-full rounded-2xl object-cover shadow-card sm:rounded-3xl" />
                {block.caption && <figcaption className="mt-2.5 text-center text-[13px] text-muted">{block.caption}</figcaption>}
              </figure>
            );
            return <p key={block.id || i} className="my-4 whitespace-pre-wrap break-words text-[15px] leading-[1.75] text-charcoal/85 sm:my-5 sm:text-[16px] sm:leading-[1.85]">{block.text}</p>;
          })}
          {post.tags.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-1.5 border-t border-line pt-5 sm:mt-10 sm:gap-2 sm:pt-6">
              {post.tags.map((t) => <span key={t} className="max-w-full break-words rounded-full bg-paper px-3 py-1 text-[11.5px] font-semibold text-charcoal/75 sm:px-3.5 sm:py-1.5 sm:text-[12px]">{t}</span>)}
            </div>
          )}
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-xl font-extrabold text-charcoal sm:text-2xl">Related Articles</h2>
            <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">{related.map((p) => <BlogCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, loading } = usePublicServices();
  const { categories: techCategories } = usePublicTechnologies();
  const { openWithService } = useQuote();
  const service = services.find((s) => s.slug === slug);
  if (!service) return loading ? <DetailHero eyebrow="Services" title="Loading service" backTo="/services" backLabel="Back to Services" /> : <NotFoundDetail backTo="/services" label="Back to Services" />;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  return (
    <>
      <DetailHero eyebrow={service.category} title={service.title} sub={service.tagline} backTo="/services" backLabel="Back to Services">
        <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-blue sm:mt-7 sm:h-16 sm:w-16"><DynIcon name={service.icon} className="h-6 w-6 sm:h-8 sm:w-8" /></span>
      </DetailHero>
      <section className="bg-white py-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            {service.image && <img src={service.image} alt={service.title} className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover shadow-card sm:mb-8 sm:rounded-3xl" />}
            <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">About this service</h2>
            <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-[1.75] text-muted sm:mt-4 sm:text-[15.5px] sm:leading-[1.85]">{service.longDescription || service.description}</p>
            {service.features.length > 0 && (
              <>
                <h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">What is included</h3>
                <ul className="mt-3 grid gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
                  {service.features.map((f) => <li key={f} className="card-lift flex min-w-0 items-start gap-2.5 rounded-2xl border border-line bg-paper p-3.5 text-[13.5px] font-medium leading-snug text-charcoal/85 sm:p-4 sm:text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}
                </ul>
              </>
            )}
            {service.benefits.length > 0 && (
              <>
                <h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">Benefits</h3>
                <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">{service.benefits.map((b) => <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-[15px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{b}</li>)}</ul>
              </>
            )}
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card-lift rounded-3xl bg-ink p-5 text-white sm:p-7">
              <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">Start with {service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-grey">Tell us about your project and we will reply with next steps.</p>
              {service.deliveryTime && <p className="mt-4 flex items-center gap-2 text-sm text-grey"><Clock3 className="h-4 w-4 text-accent" />{service.deliveryTime}</p>}
              {service.technologies.length > 0 && (
                <div className="mt-5">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-grey">Technologies</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {service.technologies.map((t) => {
                      const match = techCategories.flatMap((c) => c.items).find((item) => item.slug === slugifyText(t));
                      return match
                        ? <Link key={t} to={`/technologies/${match.slug}`} className="max-w-full break-words rounded-md bg-white/10 px-2.5 py-1.5 text-[12px] font-semibold transition hover:bg-brand">{t}</Link>
                        : <span key={t} className="max-w-full break-words rounded-md bg-white/10 px-2.5 py-1.5 text-[12px] font-semibold">{t}</span>;
                    })}
                  </div>
                </div>
              )}
              {service.deliverables.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-grey">You receive</p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-grey">{service.deliverables.map((d) => <li key={d} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{d}</li>)}</ul>
                </div>
              )}
              <button type="button" onClick={() => openWithService(service.title)} className="btn-primary mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:mt-6 sm:px-6 sm:py-3.5">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">More Services</h2>
            <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {others.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="card-lift group rounded-2xl border border-line bg-white p-4 shadow-card sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white transition group-hover:bg-brand sm:h-12 sm:w-12"><DynIcon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                  <h3 className="font-display mt-3 line-clamp-1 break-words text-base font-bold text-charcoal group-hover:text-brand sm:mt-4 sm:line-clamp-none sm:text-[17px]">{s.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">{s.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand sm:mt-4 sm:text-sm">View Service <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects, loading } = usePublicProjects();
  const { open } = useQuote();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return loading ? <DetailHero eyebrow="Portfolio" title="Loading project" backTo="/portfolio" backLabel="Back to Portfolio" /> : <NotFoundDetail backTo="/portfolio" label="Back to Portfolio" />;
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const links = [
    { label: "Live Website", url: project.liveUrl },
    { label: "Demo", url: project.demoUrl },
    { label: "GitHub", url: project.githubUrl },
  ].filter((l) => l.url);
  return (
    <>
      <DetailHero eyebrow={project.category} title={project.name} sub={project.description} backTo="/portfolio" backLabel="Back to Portfolio">
        <div className="mt-5 flex min-w-0 flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-[13px] text-muted sm:mt-7 sm:gap-x-6 sm:gap-y-2.5 sm:pt-6 sm:text-sm">
          {project.client && <span>Client: <b className="text-ink">{project.client}</b></span>}
          {project.year && <span>Year: <b className="text-ink">{project.year}</b></span>}
          {project.duration && <span>Timeline: <b className="text-ink">{project.duration}</b></span>}
          {project.industry && <span>Industry: <b className="text-ink">{project.industry}</b></span>}
        </div>
      </DetailHero>
      <section className="bg-white py-8 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {project.image && <img src={project.image} alt={project.name} className="mb-6 aspect-[16/9] w-full rounded-2xl bg-paper object-cover shadow-card sm:mb-10 sm:rounded-3xl" />}
          <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">Project Overview</h2>
          <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-[1.75] text-muted sm:mt-4 sm:text-[15.5px] sm:leading-[1.85]">{project.longDescription}</p>
          {project.challenge && (<><h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">The Challenge</h3><p className="mt-2.5 whitespace-pre-wrap text-[15px] leading-[1.75] text-muted sm:mt-3 sm:text-[15.5px] sm:leading-[1.85]">{project.challenge}</p></>)}
          {project.solution && (<><h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">Our Solution</h3><p className="mt-2.5 whitespace-pre-wrap text-[15px] leading-[1.75] text-muted sm:mt-3 sm:text-[15.5px] sm:leading-[1.85]">{project.solution}</p></>)}
          {project.features.length > 0 && (
            <><h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">Key Features</h3>
            <ul className="mt-3 grid gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">{project.features.map((f) => <li key={f} className="card-lift flex min-w-0 items-start gap-2.5 rounded-2xl border border-line bg-paper p-3.5 text-[13.5px] font-medium leading-snug text-charcoal/85 sm:p-4 sm:text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}</ul></>
          )}
          {project.results.length > 0 && (
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-9 sm:grid-cols-3 sm:gap-3">
              {project.results.map((r) => <div key={r.label} className="card-lift rounded-2xl border border-brand/20 bg-brand-light p-4 text-center sm:p-5"><p className="break-words font-display text-lg font-extrabold text-brand sm:text-2xl">{r.value}</p><p className="mt-1 break-words text-[12px] font-medium text-charcoal/70">{r.label}</p></div>)}
            </div>
          )}
          {project.technologies.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-1.5 sm:mt-8">{project.technologies.map((t) => <span key={t} className="max-w-full break-words rounded-md bg-ink px-3 py-1.5 text-[12px] font-semibold text-white">{t}</span>)}</div>
          )}
          <div className="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3">
            {links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand sm:px-6 sm:py-3">{l.label} <ExternalLink className="h-4 w-4" /></a>)}
            <button type="button" onClick={open} className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold sm:px-6 sm:py-3">Build Something Like This <ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-paper py-10 sm:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">More Projects</h2>
          <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">{others.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        </div></section>
      )}
      <CTASection />
    </>
  );
}

export function TeamDetailPage() {
  const { slug } = useParams();
  const { team, loading } = usePublicTeam();
  const member = team.find((m) => m.slug === slug);
  if (!member) return loading ? <DetailHero eyebrow="Our Team" title="Loading profile" backTo="/team" backLabel="Back to Team" /> : <NotFoundDetail backTo="/team" label="Back to Team" />;
  const others = team.filter((m) => m.slug !== member.slug).slice(0, 4);
  return (
    <>
      <DetailHero eyebrow="" title={member.name} sub={member.role} backTo="/team" backLabel="Back to Team">
        {(member.department || member.location) && (
          <div className="mt-4 flex min-w-0 flex-wrap items-center gap-x-3.5 gap-y-2 text-[13px] text-[#D8DEE8] sm:mt-5 sm:gap-x-5 sm:text-sm">
            {member.department && <span className="inline-flex max-w-full items-center break-words rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{member.department}</span>}
            {member.location && <span className="flex min-w-0 items-center gap-1.5 break-words"><MapPin className="h-4 w-4 shrink-0 text-brand" />{member.location}</span>}
          </div>
        )}
      </DetailHero>
      <section className="bg-white py-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[0.85fr_1.4fr]">
          <Reveal>
            {member.image
              ? <img src={member.image} alt={member.name} className="aspect-[4/3] w-full rounded-2xl bg-paper object-cover object-[center_18%] shadow-card sm:aspect-[4/5] sm:rounded-3xl" />
              : <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-ink font-display text-5xl font-extrabold text-white sm:aspect-[4/5] sm:rounded-3xl sm:text-6xl">{member.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}</div>}
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">About {member.name.split(" ")[0]}</h2>
            <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-[1.75] text-muted sm:mt-4 sm:text-[15.5px] sm:leading-[1.85]">{member.bio || `${member.name} is part of the ElyvoraTech team${member.role ? ` as ${member.role}` : ""}, based at ${member.location || "Hazara University"}.`}</p>
            {member.skills.length > 0 && (
              <><h3 className="font-display mt-6 text-base font-extrabold text-charcoal sm:mt-8 sm:text-lg">Skills and Experience</h3>
              <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-3.5 sm:gap-2">{member.skills.map((s) => <span key={s} className="max-w-full break-words rounded-full bg-paper px-3 py-1 text-[12px] font-semibold text-charcoal/80 sm:px-3.5 sm:py-1.5 sm:text-[12.5px]">{s}</span>)}</div></>
            )}
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
              {member.portfolioUrl && <a href={member.portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${member.name} portfolio`} title={`View ${member.name} portfolio`} className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none sm:px-6 sm:py-3 focus-visible:ring-2 focus-visible:ring-brand/40">View Portfolio <ExternalLink className="h-4 w-4 shrink-0" /></a>}
              {member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} title={`${member.name} on LinkedIn`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"><LinkedinIcon className="h-4 w-4 shrink-0" /> LinkedIn</a>}
              {member.githubUrl && <a href={member.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`} title={`${member.name} on GitHub`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"><GithubIcon className="h-4 w-4 shrink-0" /> GitHub</a>}
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  aria-label={`Email ${member.name} at ${member.email}`}
                  title={`Email ${member.name} at ${member.email}`}
                  className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border border-line px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all">Email: {member.email}</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-paper py-10 sm:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">More Team Members</h2>
          <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">{others.map((m) => <TeamCard key={m.slug} m={m} />)}</div>
        </div></section>
      )}
      <CTASection />
    </>
  );
}

export function TechnologyDetailPage() {
  const { slug } = useParams();
  const { categories, loading } = usePublicTechnologies();
  const { services } = usePublicServices();
  const { open } = useQuote();
  const found = categories.flatMap((c) => c.items.map((item) => ({ category: c, item })))
    .find(({ item }) => item.slug === slug || slugifyText(item.name) === slug);
  if (!found) return loading ? <DetailHero eyebrow="Technologies" title="Loading technology" backTo="/technologies" backLabel="Back to Technologies" /> : <NotFoundDetail backTo="/technologies" label="Back to Technologies" />;
  const { category, item } = found;
  const related = category.items.filter((t) => t.slug !== item.slug).slice(0, 4);
  const relatedServices = item.relatedServices.map((title) => ({
    title,
    service: services.find((sv) => sv.slug === slugifyText(title)),
  }));
  return (
    <>
      <DetailHero eyebrow={category.title} title={item.name} sub={item.description} backTo="/technologies" backLabel="Back to Technologies">
        <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand font-mono text-lg font-bold text-white shadow-blue sm:h-16 sm:w-16 sm:text-xl">{item.name.slice(0, 2).toUpperCase()}</span>
          {item.level > 0 && (
            <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-bold text-charcoal sm:px-4 sm:py-2 sm:text-sm">Proficiency {item.level}%</span>
          )}
        </div>
      </DetailHero>
      <section className="bg-white py-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            {item.overview && (
              <>
                <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">What it is</h2>
                <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-[1.75] text-muted sm:mt-4 sm:text-[15.5px] sm:leading-[1.85]">{item.overview}</p>
              </>
            )}
            {item.howWeUse && (
              <>
                <h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">How we use it</h3>
                <p className="mt-2.5 whitespace-pre-wrap text-[15px] leading-[1.75] text-muted sm:mt-3 sm:text-[15.5px] sm:leading-[1.85]">{item.howWeUse}</p>
              </>
            )}
            {item.howWeDeliver.length > 0 && (
              <>
                <h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">How we deliver with it</h3>
                <ol className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                  {item.howWeDeliver.map((step, i) => (
                    <li key={step} className="card-lift flex items-start gap-3 rounded-2xl border border-line bg-paper p-3.5 sm:gap-4 sm:p-5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-sm font-extrabold text-white sm:h-9 sm:w-9">{i + 1}</span>
                      <span className="pt-1 text-sm font-medium leading-relaxed text-charcoal/85 sm:pt-1.5 sm:text-[15px]">{step}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {item.useCases.length > 0 && (
              <>
                <h3 className="font-display mt-7 text-lg font-extrabold leading-snug text-charcoal sm:mt-9 sm:text-xl">Use cases</h3>
                <ul className="mt-3 grid gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
                  {item.useCases.map((u) => (
                    <li key={u} className="card-lift flex items-start gap-2.5 rounded-2xl border border-line bg-paper p-3.5 text-[13.5px] font-medium leading-snug text-charcoal/85 sm:p-4 sm:text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{u}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {item.level > 0 && (
              <div className="card-lift mt-7 rounded-3xl border border-line bg-paper p-5 sm:mt-9 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-extrabold text-charcoal sm:text-xl">Proficiency</h3>
                  <span className="rounded-full bg-brand-light px-3.5 py-1.5 text-sm font-bold text-brand">{item.level}%</span>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-paper-2" role="progressbar" aria-valuenow={item.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${item.name} proficiency`}>
                  <div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-glow" style={{ width: `${Math.min(100, Math.max(0, item.level))}%` }} />
                </div>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card-lift rounded-3xl bg-ink p-5 text-white sm:p-7">
              <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">Build with {item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-grey">{category.blurb}</p>
              {item.features.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-grey">Key features</p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-grey">
                    {item.features.map((f) => (
                      <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {relatedServices.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-grey">Related services</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {relatedServices.map(({ title, service }) => service
                      ? <Link key={title} to={`/services/${service.slug}`} className="rounded-md bg-white/10 px-2.5 py-1.5 text-[12px] font-semibold transition hover:bg-brand">{title}</Link>
                      : <span key={title} className="rounded-md bg-white/10 px-2.5 py-1.5 text-[12px] font-semibold">{title}</span>)}
                  </div>
                </div>
              )}
              <button type="button" onClick={open} className="btn-primary mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:mt-6 sm:px-6 sm:py-3.5">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-xl font-extrabold leading-tight text-charcoal sm:text-2xl">Related technologies</h2>
            <p className="mt-1.5 text-sm text-muted">More from {category.title}.</p>
            <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {related.map((t) => (
                <Link key={t.slug} to={`/technologies/${t.slug}`} className="card-lift group rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-mono text-[14px] font-bold text-white transition group-hover:bg-brand sm:h-11 sm:w-11 sm:text-[15px]">{t.name.slice(0, 2).toUpperCase()}</span>
                  <h3 className="font-display mt-3 line-clamp-1 break-words text-[15px] font-bold text-charcoal group-hover:text-brand sm:mt-4 sm:line-clamp-none sm:text-base">{t.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted sm:text-sm">{t.description}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand sm:mt-3 sm:text-sm">View Details <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}
