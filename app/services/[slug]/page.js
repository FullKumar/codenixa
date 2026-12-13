import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { services, process, company, projects } from "@/data/site";
import ProjectCard from "@/components/ProjectCard";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = slug === "ecommerce" ? projects.filter((p) => p.category === "E-commerce") : [];

  return (
    <>
      <PageHeader title={s.title} text={s.intro} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}>
        <div className="btn-row">
          <Link href={`/contact?service=${s.slug}`} className="btn btn-primary btn-lg">
            Get a quote
          </Link>
          <Link href="/portfolio" className="btn btn-outline btn-lg">
            See our work
          </Link>
        </div>
      </PageHeader>

      <section className="section">
        <div className="container detail">
          <div className="detail-main">
            <h2>What's included</h2>
            <div className="features">
              {s.features.map(([t, d]) => (
                <div key={t} className="feature">
                  <Icon name="check" size={18} />
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2>What we build</h2>
            <ul className="pill-list">
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>

            <h2>How the project runs</h2>
            <ol className="timeline">
              {process.map(([t, d], i) => (
                <li key={t}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2>Common questions</h2>
            <Faq items={s.faqs} />
          </div>

          <aside className="detail-side">
            <div className="box box--brand">
              <h3>Start a project</h3>
              <p>Send us a short description. We'll reply within one working day with questions or a quote.</p>
              <Link href={`/contact?service=${s.slug}`} className="btn btn-white btn-block">
                Request a quote
              </Link>
              <a className="box-phone" href={`tel:${company.phone.replace(/[\s-]/g, "")}`}>
                <Icon name="call" size={16} /> {company.phone}
              </a>
            </div>
            <div className="box">
              <h3>Technology</h3>
              <p className="box-tech">{s.stack.join(" · ")}</p>
            </div>
            <div className="box">
              <h3>Other services</h3>
              <nav className="box-links">
                {services
                  .filter((x) => x.slug !== s.slug)
                  .map((x) => (
                    <Link key={x.slug} href={`/services/${x.slug}`}>
                      {x.title} <Icon name="arrow" size={15} />
                    </Link>
                  ))}
              </nav>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <h2 className="h2-plain">Related projects</h2>
            <div className="project-grid">
              {related.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
