import Link from "next/link";
import Icon from "./Icon";

export default function ProjectCard({ p, large }) {
  return (
    <Link href={`/portfolio/${p.slug}`} className={`project ${large ? "project--large" : ""}`}>
      <div className="project-shot">
        <div className="shot-bar">
          <i />
          <i />
          <i />
          <span>{p.domain}</span>
        </div>
        <div className="shot-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`${p.name} website`} loading="lazy" />
        </div>
      </div>
      <div className="project-info">
        <div>
          <p className="project-cat">
            {p.category} · {p.industry}
          </p>
          <h3>{p.name}</h3>
          {large && <p className="project-text">{p.text}</p>}
        </div>
        <span className="project-go" aria-hidden>
          <Icon name="arrow" size={18} />
        </span>
      </div>
    </Link>
  );
}
