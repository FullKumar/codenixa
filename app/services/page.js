import PageHeader from "@/components/PageHeader";
import ServiceGrid from "@/components/ServiceGrid";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import CtaBand from "@/components/CtaBand";

export const metadata = { title: "Services", description: "Web development, e-commerce, custom software, mobile apps, UI/UX design, hosting and SEO." };

export default function Services() {
  return (
    <>
      <PageHeader
        title="Our services"
        text="Design, development, hosting and marketing from one team. Choose a service to see what's included."
        crumbs={[{ label: "Services" }]}
        image="/img/code.jpg"
      />
      <section className="section">
        <div className="container">
          <ServiceGrid />
        </div>
      </section>
      <Process />
      <TechStack />
      <CtaBand title="Not sure what you need?" text="Book a free 20 minute call. We'll listen and recommend an approach that fits your goals and budget." />
    </>
  );
}
