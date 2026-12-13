import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { company } from "@/data/site";

export const metadata = { title: "Contact", description: "Contact Codenixa for a free consultation and project quote." };

export default function Contact() {
  const tel = company.phone.replace(/[\s-]/g, "");
  return (
    <>
      <PageHeader
        title="Contact us"
        text="Tell us about your project. We reply within one working day, usually much sooner."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section section--tight">
        <div className="container contact">
          <div className="contact-form">
            <h2>Send us a message</h2>
            <Suspense>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="contact-info">
            <ul>
              <li>
                <Icon name="call" />
                <div>
                  <small>Phone</small>
                  <a href={`tel:${tel}`}>{company.phone}</a>
                </div>
              </li>
              <li>
                <Icon name="mail" />
                <div>
                  <small>Email</small>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </li>
              <li>
                <Icon name="pin" />
                <div>
                  <small>Office</small>
                  <span>{company.address}</span>
                </div>
              </li>
              <li>
                <Icon name="clock" />
                <div>
                  <small>Office hours</small>
                  <span>{company.hours}</span>
                </div>
              </li>
            </ul>
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block">
              Message us on WhatsApp
            </a>
            <div className="map">
              <iframe src={company.mapEmbed} title="Office location on map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
