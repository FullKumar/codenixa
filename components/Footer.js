import Link from "next/link";
import { company, services } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  const tel = company.phone.replace(/[\s-]/g, "");
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo light />
            <p>
              {company.legal} is a software and web development company in Dhaka. We build websites, online shops, mobile apps and business
              software.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About us</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${tel}`}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <p>{company.address}</p>
            <p>{company.hours}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.legal}. All rights reserved.
          </span>
          <div>
            {company.socials.map((s) => (
              <a key={s.name} href={s.href}>
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
