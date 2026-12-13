import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import BlogCard from "@/components/BlogCard";
import CtaBand from "@/components/CtaBand";
import { posts, formatDate } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const more = posts.filter((x) => x.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="article">
        <header className="container article-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i>/</i>
            <Link href="/blog">Blog</Link>
          </nav>
          <p className="post-meta">
            {post.category} · {formatDate(post.date)} · {post.readTime}
          </p>
          <h1>{post.title}</h1>
          <p className="lead">{post.excerpt}</p>
        </header>
        <div className="container article-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt="" />
        </div>
        <div className="container article-body">
          {post.body.map(([type, content], i) =>
            type === "h" ? (
              <h2 key={i}>{content}</h2>
            ) : type === "ul" ? (
              <ul key={i}>
                {content.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{content}</p>
            )
          )}
          <div className="article-cta">
            <p>
              <b>Planning a project?</b> Get a written, fixed price quote within one working day.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Get a free quote
            </Link>
          </div>
          <Link href="/blog" className="text-link">
            <Icon name="arrow" size={16} className="flip" /> Back to blog
          </Link>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <h2 className="h2-plain">More articles</h2>
            <div className="posts posts--2">
              {more.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
