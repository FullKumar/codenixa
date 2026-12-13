import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import CtaBand from "@/components/CtaBand";
import { company, whyUs, overview } from "@/data/site";

export const metadata = { title: "About us", description: "Codenixa is a software and web development company based in Dhaka, Bangladesh." };

export default function About() {
  return (
    <>
      <PageHeader
        title="About Codenixa"
        text={`We are a software and web development company in Dhaka, working with businesses across Bangladesh since ${company.founded}.`}
        crumbs={[{ label: "About" }]}
        image="/img/office.jpg"
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="label">Who we are</p>
            <h2>Technology that fits the way Bangladeshi businesses work</h2>
          </div>
          <div className="prose">
            <p>
              Codenixa started with a simple observation: many businesses in Bangladesh were paying for websites and software that looked fine
              on launch day but were slow, hard to update and impossible to get support for.
            </p>
            <p>
              We work differently. We agree the scope and price in writing, design before we build, share progress through a live preview, and
              stay available after launch. Our projects include company websites, online shops, hosting platforms and business software.
            </p>
            <p>
              We understand the local details that matter, from bKash and Nagad payments to courier booking and Bangla content, and we build
              to an international standard of quality.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container two-col">
          <div>
            <p className="label">Company overview</p>
            <h2>Who is Codenixa?</h2>
            <p className="body-lg">The short version, for anyone who needs the facts in one place.</p>
          </div>
          <table className="overview">
            <tbody>
              {overview.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container two-col two-col--even">
          <div className="mv">
            <h3>Our mission</h3>
            <p>To give businesses of every size in Bangladesh reliable, well built technology at a fair and clear price.</p>
          </div>
          <div className="mv">
            <h3>Our vision</h3>
            <p>To be the technology partner businesses recommend to each other because we deliver what we promise.</p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionTitle label="Our commitments" title="What you can expect when you work with us" />
          <div className="commit">
            {whyUs.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="wide-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/planning.jpg" alt="Team planning a project together" />
        </div>
      </div>

      <Process />
      <TechStack />
      <CtaBand title="Let's talk about your project" />
    </>
  );
}
