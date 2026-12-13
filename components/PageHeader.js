import Link from "next/link";

// ভিতরের পেজের উপরের অংশ + breadcrumb
export default function PageHeader({ title, text, crumbs = [], image, children }) {
  return (
    <section className={`page-header ${image ? "page-header--image" : ""}`}>
      <div className="container page-header-in">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                <i>/</i>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
        {image && (
          <div className="page-header-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" />
          </div>
        )}
      </div>
    </section>
  );
}
