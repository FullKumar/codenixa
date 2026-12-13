import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-header notfound">
      <div className="container">
        <p className="label">404</p>
        <h1>Page not found</h1>
        <p className="lead">The page you're looking for doesn't exist or has moved.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary btn-lg">
            Go to homepage
          </Link>
          <Link href="/contact" className="btn btn-outline btn-lg">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
