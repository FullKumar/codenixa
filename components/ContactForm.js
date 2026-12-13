"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { company, services } from "@/data/site";

// এখন ফর্মটি ইমেইল অ্যাপ খুলে দেয়। পরে API / Formspree যুক্ত করা যাবে।
export default function ContactForm() {
  const params = useSearchParams();
  const plan = params.get("plan");
  const service = params.get("service");
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nCompany: ${d.get("company")}\nService: ${d.get("service")}\nBudget: ${d.get("budget")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Project inquiry: " + d.get("service"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const defService = services.find((s) => s.slug === service)?.title || (plan === "E-commerce" ? "E-commerce development" : services[0].title);

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="row">
        <label>
          Name <em>*</em>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone <em>*</em>
          <input name="phone" required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" />
        </label>
      </div>
      <div className="row">
        <label>
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Company
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <div className="row">
        <label>
          Service
          <select name="service" defaultValue={defService}>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          Budget
          <select name="budget" defaultValue={plan ? `${plan} package` : "Not sure yet"}>
            {plan && <option>{plan} package</option>}
            <option>Under ৳15,000</option>
            <option>৳15,000 to ৳35,000</option>
            <option>৳35,000 to ৳80,000</option>
            <option>Above ৳80,000</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label>
        About your project <em>*</em>
        <textarea name="message" rows={5} required placeholder="What do you need, and when would you like it done?" />
      </label>
      <button className="btn btn-primary" type="submit">
        Send inquiry
      </button>
      {sent && <p className="form-msg">Your email app should open with the message ready. If it doesn't, email us at {company.email}.</p>}
    </form>
  );
}
