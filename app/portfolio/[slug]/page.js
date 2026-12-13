import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} project`, description: p.text } : {};
}

export default async function Project({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHeader title={p.name} text={p.text} crumbs={[{ label: "Portfolio", href: "/portfolio" }, { label: p.name }]}>
        <dl className="meta">
          <div>
            <dt>Industry</dt>
            <dd>{p.industry}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.domain} <Icon name="external" size={14} />
                </a>
              ) : (
                p.domain
              )}
            </dd>
          </div>
        </dl>
      </PageHeader>

      <section className="section section--tight">
        <div className="container">
          <div className="case-shot">
            <div className="shot-bar">
              <i />
              <i />
              <i />
              <span>{p.domain}</span>
            </div>
            <div className="case-scroll">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.full || p.image} alt={`${p.name} website, full page`} />
            </div>
          </div>
          <p className="case-hint">Scroll inside the screenshot to see more of the page.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container case">
          <div>
            <h2>The brief</h2>
            <p>{p.challenge}</p>
            <h2>What we did</h2>
            <p>{p.solution}</p>
          </div>
          <aside className="box">
            <h3>Project scope</h3>
            <ul className="scope">
              {p.scope.map((s) => (
                <li key={s}>
                  <Icon name="check" size={16} /> {s}
                </li>
              ))}
            </ul>
            {p.url && (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block">
                Visit website <Icon name="external" size={16} />
              </a>
            )}
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="stitle stitle--link">
              <h2>More projects</h2>
              <Link href="/portfolio" className="text-link">
                All projects <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="project-grid">
              {others.map((o) => (
                <ProjectCard key={o.slug} p={o} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
