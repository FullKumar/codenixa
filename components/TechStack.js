import { techGroups } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function TechStack() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle label="Technology" title="Which technology do we use?" text="We choose proven, well supported technology so your project is easy to maintain for years." />
        <div className="tech">
          {techGroups.map(([g, items]) => (
            <div key={g}>
              <h3>{g}</h3>
              <ul>
                {items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
