import Link from "next/link";
import { company } from "@/data/site";

export default function CtaBand({ title = "Have a project in mind?", text = "Tell us what you need. We'll reply within one working day with questions or a quote." }) {
  return (
    <section className="cta">
      <div className="container cta-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-btns">
          <Link href="/contact" className="btn btn-white">
            Get a free quote
          </Link>
          <a href={`tel:${company.phone.replace(/[\s-]/g, "")}`} className="btn btn-ghost-white">
            Call {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
