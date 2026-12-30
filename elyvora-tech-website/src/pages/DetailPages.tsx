import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, ExternalLink, Mail, MapPin } from "lucide-react";
import { usePublicBlog, usePublicServices, usePublicTeam } from "../hooks/usePublicData";
import { usePublicTechnologies } from "../hooks/usePublicTechnologies";
import { usePublicProjects } from "../hooks/usePublicProjects";
import { CTASection, useQuote } from "../components/layout/index";
import { DynIcon, GithubIcon, LinkedinIcon, Reveal } from "../components/ui/index";
import { slugifyText } from "../lib/mappers";

/* Shared detail chrome. Each detail type has its own composition below;
   only the back link, the page header rhythm and the not-found state are
   common. Content comes from the same API-backed hooks as before. */

function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="ely-link text-sm">
      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /> {label}
    </Link>
  );
}

function DetailHeader({ backTo, backLabel, eyebrow, title, sub, children }: {
  backTo: string; backLabel: string; eyebrow?: string; title: string; sub?: string; children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-white pb-14 pt-12 sm:pb-20 sm:pt-16">
      <div className="ely-container">
        <BackLink to={backTo} label={backLabel} />
        <div className="mt-10 max-w-4xl">
          {eyebrow && <p className="ely-eyebrow">{eyebrow}</p>}
          <h1 className="ely-h1 mt-5 break-words">{title}</h1>
          {sub && <p className="ely-lead mt-6 max-w-2xl break-words">{sub}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

function NotFoundDetail({ backTo, label }: { backTo: string; label: string }) {
  return (
    <section className="ely-section bg-white">
      <div className="ely-container">
        <div className="ely-empty mx-auto max-w-2xl text-center">
          <h1 className="ely-h2">This page is not available</h1>
          <p className="ely-body mx-auto mt-4 max-w-md">It may still be in draft, or the link has changed. Browse the full list instead.</p>
          <Link to={backTo} className="ely-btn ely-btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {label}
          </Link>
        </div>
      </div>
    </section>
  );
}

function LoadingDetail({ eyebrow, title, backTo, backLabel }: { eyebrow: string; title: string; backTo: string; backLabel: string }) {
  return <DetailHeader backTo={backTo} backLabel={backLabel} eyebrow={eyebrow} title={title} />;
}

function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`whitespace-pre-wrap break-words text-[1.0625rem] leading-[1.8] text-[#344054] ${className}`}>{children}</div>;
}

function Ruled({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 py-4 text-[0.95rem] leading-relaxed text-[#344054]">
          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Article ---------------- */

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blogPosts, loading } = usePublicBlog();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return loading ? <LoadingDetail eyebrow="Blog" title="Loading article" backTo="/blog" backLabel="Back to Blog" /> : <NotFoundDetail backTo="/blog" label="Back to Blog" />;
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 3);
  const initials = post.author.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return (
    <>
      <section className="border-b border-line bg-white pb-12 pt-12 sm:pt-16">
        <div className="ely-container max-w-3xl">
          <BackLink to="/blog" label="Back to Blog" />
          {post.category && <p className="ely-eyebrow mt-10">{post.category}</p>}
          <h1 className="ely-h1 mt-5 break-words text-[2.1rem] sm:text-[2.8rem]">{post.title}</h1>
          {post.excerpt && <p className="ely-lead mt-6 break-words">{post.excerpt}</p>}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
            <span className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-heading)] text-sm font-bold text-white">{initials}</span>
              <span className="min-w-0">
                <span className="block break-words text-sm font-bold text-[var(--color-heading)]">{post.author}</span>
                {post.authorRole && <span className="block break-words text-sm text-muted">{post.authorRole}</span>}
              </span>
            </span>
            {post.date && <span className="flex items-center gap-1.5 text-sm text-muted"><CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />{post.date}</span>}
            {post.readTime && <span className="flex items-center gap-1.5 text-sm text-muted"><Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />{post.readTime}</span>}
          </div>
        </div>
      </section>
      {post.image && (
        <div className="ely-container -mt-0 pt-12">
          <div className="ely-media mx-auto max-w-5xl aspect-[16/9]"><img src={post.image} alt={post.title} className="object-cover" /></div>
        </div>
      )}
      <article className="ely-section pt-12 sm:pt-16">
        <div className="ely-container max-w-3xl">
          <div className="ely-prose">
            {post.blocks.length === 0 && <p>{post.excerpt}</p>}
            {post.blocks.map((block, i) => {
              if (block.type === "heading") {
                return block.level === 3
                  ? <h3 key={block.id || i} className="break-words">{block.text}</h3>
                  : <h2 key={block.id || i} className="break-words">{block.text}</h2>;
              }
              if (block.type === "quote") return <blockquote key={block.id || i}>{block.text}</blockquote>;
              if (block.type === "list") return (
                <ul key={block.id || i}>{(block.items || []).map((item) => <li key={item} className="break-words">{item}</li>)}</ul>
              );
              if (block.type === "image" && block.src) return (
                <figure key={block.id || i}>
                  <img src={block.src} alt={block.caption || post.title} loading="lazy" className="w-full rounded-[var(--radius-md)] object-cover" />
                  {block.caption && <figcaption className="ely-meta mt-3 text-center">{block.caption}</figcaption>}
                </figure>
              );
              return <p key={block.id || i} className="whitespace-pre-wrap break-words">{block.text}</p>;
            })}
          </div>
          {post.tags.length > 0 && (
            <div className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8">
              {post.tags.map((t) => <span key={t} className="max-w-full break-words rounded-[var(--radius-sm)] border border-line px-3 py-1.5 text-[0.8rem] font-semibold text-[#344054]">{t}</span>)}
            </div>
          )}
        </div>
      </article>
      {related.length > 0 && (
        <section className="ely-section ely-surface-muted">
          <div className="ely-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="ely-h2">Related articles</h2>
              <Link to="/blog" className="ely-link">All articles <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`} className="group block">
                    {p.image && <div className="ely-media aspect-[16/10]"><img src={p.image} alt="" loading="lazy" className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" /></div>}
                    <p className="ely-meta mt-5 font-semibold uppercase tracking-[0.12em] text-[var(--color-action)]">{p.category}</p>
                    <h3 className="ely-h3 mt-2 transition-colors group-hover:text-[var(--color-action)]">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

/* ---------------- Service ---------------- */

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, loading } = usePublicServices();
  const { categories: techCategories } = usePublicTechnologies();
  const { openWithService } = useQuote();
  const service = services.find((s) => s.slug === slug);
  if (!service) return loading ? <LoadingDetail eyebrow="Services" title="Loading service" backTo="/services" backLabel="Back to Services" /> : <NotFoundDetail backTo="/services" label="Back to Services" />;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  return (
    <>
      <DetailHeader backTo="/services" backLabel="All services" eyebrow={service.category} title={service.title} sub={service.tagline}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => openWithService(service.title)} className="ely-btn ely-btn-primary">
            Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link to="/contact" className="ely-btn ely-btn-outline">Ask a question</Link>
        </div>
      </DetailHeader>

      <section className="ely-section bg-white">
        <div className="ely-container grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <Reveal>
            <div>
              {service.image && <div className="ely-media mb-14 aspect-[16/9]"><img src={service.image} alt={service.title} className="object-cover" /></div>}
              <h2 className="ely-h2 text-[1.6rem]">About this service</h2>
              <Prose className="mt-6">{service.longDescription || service.description}</Prose>
              {service.features.length > 0 && (
                <>
                  <h3 className="ely-h3 mt-14">What is included</h3>
                  <Ruled items={service.features} />
                </>
              )}
              {service.benefits.length > 0 && (
                <>
                  <h3 className="ely-h3 mt-14">Benefits</h3>
                  <Ruled items={service.benefits} />
                </>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <aside className="ely-card self-start p-7 lg:sticky lg:top-28 sm:p-9">
              <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-heading)] text-white"><DynIcon name={service.icon} className="h-5 w-5" /></span>
              <h2 className="ely-h3 mt-6">Start with {service.title}</h2>
              <p className="ely-body mt-2 text-[0.95rem]">Tell us about your project and we will reply with next steps.</p>
              {service.deliveryTime && <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#344054]"><Clock3 className="h-4 w-4 text-[var(--color-action)]" aria-hidden="true" />{service.deliveryTime}</p>}
              {service.technologies.length > 0 && (
                <div className="mt-7 border-t border-line pt-6">
                  <p className="ely-meta font-bold uppercase tracking-[0.12em]">Technologies</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.technologies.map((t) => {
                      const match = techCategories.flatMap((c) => c.items).find((item) => item.slug === slugifyText(t));
                      return match
                        ? <Link key={t} to={`/technologies/${match.slug}`} className="ely-chip min-h-9 text-[0.8rem] hover:text-[var(--color-action)]">{t}</Link>
                        : <span key={t} className="ely-chip min-h-9 cursor-default text-[0.8rem]">{t}</span>;
                    })}
                  </div>
                </div>
              )}
              {service.deliverables.length > 0 && (
                <div className="mt-7 border-t border-line pt-6">
                  <p className="ely-meta font-bold uppercase tracking-[0.12em]">You receive</p>
                  <ul className="mt-3 space-y-2.5">{service.deliverables.map((d) => <li key={d} className="flex gap-2.5 text-sm text-[#344054]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />{d}</li>)}</ul>
                </div>
              )}
              <button type="button" onClick={() => openWithService(service.title)} className="ely-btn ely-btn-primary mt-8 w-full">Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </aside>
          </Reveal>
        </div>
      </section>

      {others.length > 0 && (
        <section className="ely-section ely-surface-muted">
          <div className="ely-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="ely-h2">More services</h2>
              <Link to="/services" className="ely-link">All services <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
              {others.map((s, i) => (
                <li key={s.slug} className="bg-white">
                  <Link to={`/services/${s.slug}`} className="group flex h-full flex-col p-7 sm:p-8">
                    <span className="ely-index">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="ely-h3 mt-6 transition-colors group-hover:text-[var(--color-action)]">{s.title}</h3>
                    <p className="ely-body mt-3 line-clamp-3 text-[0.92rem]">{s.description}</p>
                    <span className="ely-link mt-6 text-sm">View service <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

/* ---------------- Project ---------------- */

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects, loading } = usePublicProjects();
  const { open } = useQuote();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return loading ? <LoadingDetail eyebrow="Portfolio" title="Loading project" backTo="/portfolio" backLabel="Back to Portfolio" /> : <NotFoundDetail backTo="/portfolio" label="Back to Portfolio" />;
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const links = [
    { label: "Live website", url: project.liveUrl },
    { label: "Demo", url: project.demoUrl },
    { label: "GitHub", url: project.githubUrl },
  ].filter((l) => l.url);
  const facts = [
    { k: "Client", v: project.client },
    { k: "Year", v: project.year },
    { k: "Timeline", v: project.duration },
    { k: "Industry", v: project.industry },
  ].filter((f) => f.v);
  return (
    <>
      <DetailHeader backTo="/portfolio" backLabel="All projects" eyebrow={project.category} title={project.name} sub={project.description}>
        {facts.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="bg-white p-5">
                <dt className="ely-meta font-bold uppercase tracking-[0.12em]">{f.k}</dt>
                <dd className="mt-1.5 break-words font-display text-[0.98rem] font-bold text-[var(--color-heading)]">{f.v}</dd>
              </div>
            ))}
          </dl>
        )}
      </DetailHeader>

      {project.image && (
        <div className="ely-container pt-12 sm:pt-16">
          <div className="ely-media mx-auto aspect-[16/9] max-w-6xl"><img src={project.image} alt={project.name} className="object-cover" /></div>
        </div>
      )}

      <section className="ely-section bg-white">
        <div className="ely-container grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <Reveal>
            <h2 className="ely-h2 text-[1.6rem]">Project overview</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div>
              {project.longDescription && <Prose>{project.longDescription}</Prose>}
              {project.challenge && (
                <div className="mt-12 border-t border-line pt-10">
                  <h3 className="ely-h3">The challenge</h3>
                  <Prose className="mt-4">{project.challenge}</Prose>
                </div>
              )}
              {project.solution && (
                <div className="mt-12 border-t border-line pt-10">
                  <h3 className="ely-h3">Our solution</h3>
                  <Prose className="mt-4">{project.solution}</Prose>
                </div>
              )}
              {project.features.length > 0 && (
                <div className="mt-12 border-t border-line pt-10">
                  <h3 className="ely-h3">Key features</h3>
                  <Ruled items={project.features} />
                </div>
              )}
              {project.results.length > 0 && (
                <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div key={r.label} className="bg-white p-6">
                      <dd className="font-display text-2xl font-extrabold text-[var(--color-heading)]">{r.value}</dd>
                      <dt className="ely-meta mt-2">{r.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
              {project.technologies.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-2">
                  {project.technologies.map((t) => <span key={t} className="ely-chip min-h-9 cursor-default text-[0.8rem]">{t}</span>)}
                </div>
              )}
              {links.length > 0 && (
                <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                  {links.map((l) => (
                    <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="ely-btn ely-btn-outline">
                      {l.label} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-14 border-t border-line pt-10">
                <p className="font-display text-xl font-bold text-[var(--color-heading)]">Working on something similar?</p>
                <button type="button" onClick={open} className="ely-btn ely-btn-primary mt-5">Start a similar project <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {others.length > 0 && (
        <section className="ely-section ely-surface-muted">
          <div className="ely-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="ely-h2">More projects</h2>
              <Link to="/portfolio" className="ely-link">All projects <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link to={`/portfolio/${p.slug}`} className="group block">
                    {p.image && <div className="ely-media aspect-[16/10]"><img src={p.image} alt="" loading="lazy" className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" /></div>}
                    <p className="ely-meta mt-5 font-semibold uppercase tracking-[0.12em] text-[var(--color-action)]">{p.category}</p>
                    <h3 className="ely-h3 mt-2 transition-colors group-hover:text-[var(--color-action)]">{p.name}</h3>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

/* ---------------- Team member ---------------- */

export function TeamDetailPage() {
  const { slug } = useParams();
  const { team, loading } = usePublicTeam();
  const member = team.find((m) => m.slug === slug);
  if (!member) return loading ? <LoadingDetail eyebrow="Our team" title="Loading profile" backTo="/team" backLabel="Back to Team" /> : <NotFoundDetail backTo="/team" label="Back to Team" />;
  const others = team.filter((m) => m.slug !== member.slug).slice(0, 4);
  const initials = member.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  const socials = [
    member.portfolioUrl && { label: "Portfolio", url: member.portfolioUrl, icon: ExternalLink },
    member.linkedinUrl && { label: "LinkedIn", url: member.linkedinUrl, icon: LinkedinIcon },
    member.githubUrl && { label: "GitHub", url: member.githubUrl, icon: GithubIcon },
  ].filter(Boolean) as { label: string; url: string; icon: any }[];
  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="ely-container">
          <BackLink to="/team" label="All team members" />
          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              {member.image ? (
                <div className="ely-media aspect-[4/5]"><img src={member.image} alt={`${member.name}, ${member.role}`} className="object-cover object-[center_18%]" /></div>
              ) : (
                <div aria-hidden="true" className="flex aspect-[4/5] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-heading)] font-display text-6xl font-extrabold text-white">{initials}</div>
              )}
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                {member.department && <p className="ely-eyebrow">{member.department}</p>}
                <h1 className="ely-h1 mt-5 break-words">{member.name}</h1>
                {member.role && <p className="mt-4 font-display text-xl font-semibold text-[var(--color-action)]">{member.role}</p>}
                {member.location && <p className="ely-meta mt-4 flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" />{member.location}</p>}
                {member.bio && <Prose className="mt-8 text-[1.05rem]">{member.bio}</Prose>}
                {member.skills.length > 0 && (
                  <div className="mt-10">
                    <p className="ely-meta font-bold uppercase tracking-[0.12em]">Skills</p>
                    <div className="mt-3 flex flex-wrap gap-2">{member.skills.map((s) => <span key={s} className="ely-chip min-h-9 cursor-default text-[0.8rem]">{s}</span>)}</div>
                  </div>
                )}
                {(socials.length > 0 || member.email) && (
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {socials.map((s) => (
                      <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on ${s.label}`} className="ely-btn ely-btn-outline">
                        <s.icon className="h-4 w-4" aria-hidden="true" /> {s.label}
                      </a>
                    ))}
                    {member.email && (
                      <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="ely-btn ely-btn-outline min-w-0 max-w-full">
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> <span className="min-w-0 break-all">{member.email}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="ely-section ely-surface-muted">
          <div className="ely-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="ely-h2">More of the team</h2>
              <Link to="/team" className="ely-link">All team <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((m) => (
                <li key={m.slug}>
                  <Link to={`/team/${m.slug}`} className="group block">
                    <div className="ely-media aspect-[4/5]">
                      {m.image ? <img src={m.image} alt={`${m.name}, ${m.role}`} loading="lazy" className="object-cover object-[center_18%]" /> : <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-white font-display text-3xl font-bold text-[var(--color-action)]">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>}
                    </div>
                    <p className="mt-4 font-display text-base font-bold text-[var(--color-heading)] group-hover:text-[var(--color-action)]">{m.name}</p>
                    <p className="ely-meta mt-1">{m.role}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}

/* ---------------- Technology ---------------- */

export function TechnologyDetailPage() {
  const { slug } = useParams();
  const { categories, loading } = usePublicTechnologies();
  const { services } = usePublicServices();
  const { open } = useQuote();
  const found = categories.flatMap((c) => c.items.map((item) => ({ category: c, item })))
    .find(({ item }) => item.slug === slug || slugifyText(item.name) === slug);
  if (!found) return loading ? <LoadingDetail eyebrow="Technologies" title="Loading technology" backTo="/technologies" backLabel="All technologies" /> : <NotFoundDetail backTo="/technologies" label="Back to Technologies" />;
  const { category, item } = found;
  const related = category.items.filter((t) => t.slug !== item.slug).slice(0, 4);
  const relatedServices = item.relatedServices.map((title) => ({
    title,
    service: services.find((sv) => sv.slug === slugifyText(title)),
  }));
  const level = Math.min(100, Math.max(0, item.level));
  return (
    <>
      <DetailHeader backTo="/technologies" backLabel="All technologies" eyebrow={category.title} title={item.name} sub={item.description}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={open} className="ely-btn ely-btn-primary">Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
          {item.level > 0 && <span className="ely-chip cursor-default self-start">Proficiency {level}%</span>}
        </div>
      </DetailHeader>

      <section className="ely-section bg-white">
        <div className="ely-container grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <Reveal>
            <div>
              {item.overview && (<><h2 className="ely-h2 text-[1.6rem]">What it is</h2><Prose className="mt-6">{item.overview}</Prose></>)}
              {item.howWeUse && (<><h3 className="ely-h3 mt-14">How we use it</h3><Prose className="mt-4">{item.howWeUse}</Prose></>)}
              {item.howWeDeliver.length > 0 && (
                <>
                  <h3 className="ely-h3 mt-14">How we deliver with it</h3>
                  <ol className="mt-6 divide-y divide-line border-y border-line">
                    {item.howWeDeliver.map((step, i) => (
                      <li key={step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5">
                        <span className="ely-index pt-0.5 text-[var(--color-action)]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0 break-words text-[0.95rem] leading-relaxed text-[#344054]">{step}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {item.useCases.length > 0 && (<><h3 className="ely-h3 mt-14">Use cases</h3><Ruled items={item.useCases} /></>)}
              {item.level > 0 && (
                <div className="mt-14">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="ely-h3">Proficiency</h3>
                    <span className="font-display text-sm font-bold text-[var(--color-heading)]">{level}%</span>
                  </div>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--color-border-soft)]" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={`${item.name} proficiency`}>
                    <div className="h-full rounded-full bg-[var(--color-action)]" style={{ width: `${level}%` }} />
                  </div>
                </div>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <aside className="ely-dark self-start rounded-[var(--radius-md)] p-7 sm:p-9 lg:sticky lg:top-28">
              <h2 className="ely-h3">Build with {item.name}</h2>
              {category.blurb && <p className="mt-3 text-[0.95rem] leading-relaxed text-[#C9D2E3]">{category.blurb}</p>}
              {item.features.length > 0 && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8FA0BD]">Key features</p>
                  <ul className="mt-4 space-y-2.5">{item.features.map((f) => <li key={f} className="flex gap-2.5 text-sm text-[#E1E7F1]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />{f}</li>)}</ul>
                </div>
              )}
              {relatedServices.length > 0 && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8FA0BD]">Related services</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {relatedServices.map(({ title, service }) => service
                      ? <Link key={title} to={`/services/${service.slug}`} className="inline-flex min-h-9 items-center rounded-[var(--radius-sm)] border border-white/20 px-3 text-[0.8rem] font-semibold text-white transition-colors hover:border-[var(--color-accent-cyan)] hover:text-[var(--color-accent-cyan)]">{title}</Link>
                      : <span key={title} className="inline-flex min-h-9 items-center rounded-[var(--radius-sm)] border border-white/10 px-3 text-[0.8rem] font-semibold text-[#C9D2E3]">{title}</span>)}
                  </div>
                </div>
              )}
              <button type="button" onClick={open} className="ely-btn ely-btn-primary mt-8 w-full">Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </aside>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ely-section ely-surface-muted">
          <div className="ely-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="ely-h2">Related technologies</h2>
                <p className="ely-meta mt-2">More from {category.title}.</p>
              </div>
              <Link to="/technologies" className="ely-link">All technologies <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t) => (
                <li key={t.slug} className="bg-white">
                  <Link to={`/technologies/${t.slug}`} className="group flex h-full flex-col p-6">
                    <h3 className="font-display text-[1.05rem] font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-action)]">{t.name}</h3>
                    <p className="ely-body mt-2 line-clamp-2 text-[0.9rem]">{t.description}</p>
                    <span className="ely-link mt-5 text-sm">View details <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <CTASection />
    </>
  );
}
