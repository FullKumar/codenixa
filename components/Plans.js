import Link from "next/link";
import { plans as projectPlans } from "@/data/site";
import Icon from "./Icon";

export default function Plans({ items = projectPlans, monthly = false, compact = false }) {
  return (
    <div className="plans">
      {items.map((p) => (
        <div key={p.name} className={`plan ${p.featured ? "plan--featured" : ""}`}>
          {p.featured && <span className="plan-tag">Most chosen</span>}
          <h3>{p.name}</h3>
          <p className="plan-note">{p.note}</p>
          <p className="plan-price">
            {!monthly && <small>from </small>}৳{p.price}
            {monthly && <small> / month</small>}
          </p>
          <Link href={`/contact?plan=${encodeURIComponent(p.name)}`} className={`btn ${p.featured ? "btn-primary" : "btn-outline"} btn-block`}>
            Choose {p.name}
          </Link>
          {!compact && (
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={17} />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
