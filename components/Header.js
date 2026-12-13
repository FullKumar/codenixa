"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, nav, services } from "@/data/site";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);

  useEffect(() => {
    const on = () => setShadow(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const active = (href) => pathname.startsWith(href);
  const tel = company.phone.replace(/[\s-]/g, "");

  return (
    <>
      <div className="topbar">
        <div className="container topbar-in">
          <span>{company.hours}</span>
          <div>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${tel}`}>{company.phone}</a>
          </div>
        </div>
      </div>
      <header className={`header ${shadow ? "header--shadow" : ""} ${open ? "header--open" : ""}`}>
        <div className="container header-in">
          <Logo />
          <nav className="menu" aria-label="Main">
            {nav.map((n) =>
              n.dropdown ? (
                <div key={n.href} className={`menu-drop ${drop ? "is-open" : ""}`} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <button className={`menu-link ${active(n.href) ? "is-active" : ""}`} aria-expanded={drop} onClick={() => setDrop(!drop)}>
                    {n.label} <Icon name="chevron" size={16} />
                  </button>
                  <div className="mega">
                    <div className="mega-list">
                      {services.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} className="mega-item">
                          <span className="mega-icon">
                            <Icon name={s.icon} />
                          </span>
                          <span>
                            <b>{s.title}</b>
                            <small>{s.short}</small>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mega-side">
                      <p>Not sure which service you need? Tell us what you want to achieve and we'll suggest the right approach.</p>
                      <Link href="/services" className="text-link">
                        All services <Icon name="arrow" size={16} />
                      </Link>
                      <Link href="/contact" className="text-link">
                        Book a free call <Icon name="arrow" size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href} className={`menu-link ${active(n.href) ? "is-active" : ""}`}>
                  {n.label}
                </Link>
              )
            )}
          </nav>
          <div className="header-cta">
            <a href={`tel:${tel}`} className="header-phone">
              <Icon name="call" size={17} />
              <span>{company.phone}</span>
            </a>
            <Link href="/contact" className="btn btn-primary">
              Get a quote
            </Link>
          </div>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </header>
    </>
  );
}
