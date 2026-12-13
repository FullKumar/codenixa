import PageHeader from "@/components/PageHeader";
import PortfolioFilter from "@/components/PortfolioFilter";
import CtaBand from "@/components/CtaBand";

export const metadata = { title: "Portfolio", description: "Websites and e-commerce platforms built by Codenixa." };

export default function Portfolio() {
  return (
    <>
      <PageHeader
        title="Our work"
        text="A selection of websites and online shops we have designed and developed. Select a project to read about it."
        crumbs={[{ label: "Portfolio" }]}
      />
      <section className="section section--tight">
        <div className="container">
          <PortfolioFilter />
        </div>
      </section>
      <CtaBand title="Want a website like these?" />
    </>
  );
}
