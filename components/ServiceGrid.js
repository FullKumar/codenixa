import Link from "next/link";
import { services } from "@/data/site";
import Icon from "./Icon";

// প্রতিটি সার্ভিসের ছোট ডায়াগ্রাম: মাঝের আইকন থেকে তিনটি অংশে লাইন
function ServiceArt({ icon, nodes }) {
  const ys = [22, 50, 78];
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {ys.map((y) => (
          <path key={y} d={`M30 50 C 44 50, 44 ${y}, 56 ${y}`} />
        ))}
      </svg>
      <span className="art-main">
        <Icon name={icon} size={26} />
      </span>
      {nodes.map((n, i) => (
        <span key={n} className="art-node" style={{ top: `${ys[i]}%` }}>
          <i />
          {n}
        </span>
      ))}
    </div>
  );
}

export default function ServiceGrid() {
  return (
    <div className="svc-grid">
      {services.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className={`svc ${i === 0 || i === 6 ? "svc--wide" : ""}`}>
          <ServiceArt icon={s.icon} nodes={s.nodes} />
          <div className="svc-body">
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <span className="svc-more">
              Learn more <Icon name="arrow" size={16} />
            </span>
          </div>
        </Link>
      ))}
      <Link href="/contact" className="svc svc--cta">
        <div className="svc-body">
          <h3>Need something else?</h3>
          <p>Tell us about your project and we'll tell you honestly whether we're the right team for it.</p>
          <span className="svc-more">
            Contact us <Icon name="arrow" size={16} />
          </span>
        </div>
      </Link>
    </div>
  );
}
