import Link from "next/link";
import Icon from "./Icon";

export default function SectionTitle({ label, title, text, link, center }) {
  return (
    <div className={`stitle ${center ? "stitle--center" : ""} ${link ? "stitle--link" : ""}`}>
      <div>
        {label && <p className="label">{label}</p>}
        <h2>{title}</h2>
        {text && <p className="stitle-text">{text}</p>}
      </div>
      {link && (
        <Link href={link.href} className="text-link">
          {link.label} <Icon name="arrow" size={16} />
        </Link>
      )}
    </div>
  );
}
