import Link from "next/link";
import Icon from "@/components/Icon";
import SectionTitle from "@/components/SectionTitle";
import ServiceGrid from "@/components/ServiceGrid";
import ProjectCard from "@/components/ProjectCard";
import LaunchChecklist from "@/components/LaunchChecklist";
import Plans from "@/components/Plans";
import Process from "@/components/Process";
import BlogCard from "@/components/BlogCard";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { company, services, projects, facts, whyUs, supportPlans, faqs } from "@/data/site";
import { posts } from "@/data/blog";

const chipLabel = { "web-development": "Websites", ecommerce: "E-commerce", "custom-software": "Custom software", "mobile-apps": "Mobile apps", "ui-ux-design": "UI/UX design", "domain-hosting": "Hosting", "seo-digital-marketing": "SEO and ads" };

export default function Home() {
  const [a, b, c] = projects;
  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <p className="hero-pill">
            <span /> Software and web development company in Dhaka
          </p>
          <h1>Websites, online shops and business software for growing companies</h1>
          <p className="lead">
            {company.name} designs, builds and supports websites, e-commerce platforms, mobile apps and custom software. One team for
            design, development, hosting and marketing.
          </p>
          <ul className="chips">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <Icon name={s.icon} size={16} />
                  {chipLabel[s.slug]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="btn-row btn-row--center">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Get a free quote <Icon name="arrow" size={18} />
            </Link>
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="container showcase" aria-label="Recent projects">
          {[b, a, c].map((p, i) => (
            <Link key={p.slug} href={`/portfolio/${p.slug}`} className={`show show--${i}`}>
              <div className="shot-bar">
                <i />
                <i />
                <i />
                <span>{p.domain}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={`${p.name} website`} />
            </Link>
          ))}
        </div>
      </section>

      <section className="facts">
        <div className="container facts-in">
          {facts.map(([v, l]) => (
            <div key={l}>
              <b>{v}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="Clients"
            title="Who works with Codenixa?"
            text="Online shops and service companies in Bangladesh. Each project below is live; select one to read what we did."
            center
          />
          <div className="clients">
            {projects.map((p) => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className="client">
                <b>{p.name}</b>
                <span>{p.industry}</span>
                <Icon name="external" size={16} />
              </Link>
            ))}
          </div>
          <ul className="badges">
            {whyUs.slice(0, 4).map(([t]) => (
              <li key={t}>
                <Icon name="check" size={16} /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionTitle
            label="Services"
            title="What does Codenixa build?"
            text="From a first company website to software that runs daily operations. Choose a service to see exactly what's included."
            link={{ href: "/services", label: "All services" }}
          />
          <ServiceGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle label="Portfolio" title="What have we built recently?" link={{ href: "/portfolio", label: "View all projects" }} />
          <div className="work-home">
            <ProjectCard p={a} large />
            <div className="work-home-side">
              <ProjectCard p={b} />
              <ProjectCard p={c} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionTitle
            label="Before launch"
            title="What do we set up before a website goes live?"
            text="Every project goes through the same checklist, so nothing important is left for after launch."
          />
          <LaunchChecklist />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="After launch"
            title="What support do you get after launch?"
            text="Every package includes a free support period. After that, choose a monthly plan or pay only when you need changes."
            link={{ href: "/pricing#support", label: "Compare support plans" }}
          />
          <Plans items={supportPlans} monthly compact />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="split-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/team.jpg" alt="Team working together around laptops" />
          </div>
          <div>
            <p className="label">Why Codenixa</p>
            <h2>Why work with one team for everything?</h2>
            <p className="body-lg">
              When design, development, hosting and marketing sit with different vendors, problems fall between them. With us, one team is
              responsible from the first call to long after launch.
            </p>
            <ul className="checks">
              {whyUs.map(([t, d]) => (
                <li key={t}>
                  <Icon name="check" size={18} />
                  <span>
                    <b>{t}.</b> {d}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/about" className="text-link">
              More about us <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Process />

      <section className="section section--soft">
        <div className="container">
          <SectionTitle label="Blog" title="Practical guides from our team" link={{ href: "/blog", label: "All articles" }} />
          <div className="posts">
            {posts.slice(0, 3).map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="label">FAQ</p>
            <h2>Questions about Codenixa</h2>
            <p className="body-lg">
              Something else on your mind? <Link href="/contact">Ask us directly</Link>.
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
