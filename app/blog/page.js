import PageHeader from "@/components/PageHeader";
import BlogCard from "@/components/BlogCard";
import CtaBand from "@/components/CtaBand";
import { posts } from "@/data/blog";

export const metadata = { title: "Blog", description: "Practical guides on websites, e-commerce and software for businesses in Bangladesh." };

export default function Blog() {
  return (
    <>
      <PageHeader
        title="Blog"
        text="Practical guides on websites, online shops and software for businesses in Bangladesh, written by our team."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="section section--tight">
        <div className="container posts">
          {posts.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
