import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import Plans from "@/components/Plans";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { compare, plans, faqs, supportPlans } from "@/data/site";

export const metadata = { title: "Pricing", description: "Website and e-commerce development packages in Bangladesh. Prices in BDT." };

const cell = (v) => (v === "Yes" ? <span className="yes">✓</span> : v === "No" ? <span className="no">–</span> : v);

export default function Pricing() {
  return (
    <>
      <PageHeader
        title="Pricing"
        text="Starting prices for our most requested projects. Every project gets a written quote with a fixed price before work begins."
        crumbs={[{ label: "Pricing" }]}
      />
      <section className="section section--tight">
        <div className="container">
          <Plans />
          <p className="note">
            Prices are in BDT and exclude VAT. Need custom software, a mobile app or a marketplace? <Link href="/contact">Ask for a custom quote</Link>.
          </p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionTitle label="Website packages" title="Which package is right for you?" />
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {plans.map((p) => (
                    <th scope="col" key={p.name}>
                      {p.name}
                      <small>from ৳{p.price}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map(([f, ...v]) => (
                  <tr key={f}>
                    <th scope="row">{f}</th>
                    {v.map((x, i) => (
                      <td key={i}>{cell(x)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="support">
        <div className="container">
          <SectionTitle
            label="After launch"
            title="Monthly support plans"
            text="Keep your website secure, backed up and up to date. Cancel any time with one month's notice."
          />
          <Plans items={supportPlans} monthly />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container two-col">
          <div>
            <h2>Frequently asked questions</h2>
            <p className="body-lg">
              Can't find your answer? <Link href="/contact">Contact us</Link> and we'll get back to you.
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
