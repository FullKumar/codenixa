import { process } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Process() {
  return (
    <section className="section section--soft">
      <div className="container">
        <SectionTitle label="How we work" title="How does a project with Codenixa run?" />
        <ol className="steps">
          {process.map(([t, d], i) => (
            <li key={t}>
              <span className="step-n">Step {i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
