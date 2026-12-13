import Link from "next/link";
import { formatDate } from "@/data/blog";

export default function BlogCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
      <div className="post-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt="" loading="lazy" />
      </div>
      <p className="post-meta">
        {post.category} · {formatDate(post.date)}
      </p>
      <h3>{post.title}</h3>
      <p className="post-excerpt">{post.excerpt}</p>
    </Link>
  );
}
