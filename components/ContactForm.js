"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { company, services } from "@/data/site";

// ফর্ম জমা দিলে /api/quote (Cloudflare Pages Function) ডেটাবেসে সেভ করে।
// সার্ভার না পেলে (যেমন npm run dev-এ) ইমেইল অ্যাপ খুলে দেয়।
export default function ContactForm() {
  const params = useSearchParams();
  const plan = params.get("plan");
  const service = params.get("service");
  const [state, setState] = useState("idle"); // idle | sending | sent | mailto | error
  const [error, setError] = useState("");

  const openMail = (d) => {
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nCompany: ${d.company}\nService: ${d.service}\nBudget: ${d.budget}\n\n${d.message}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Project inquiry: " + d.service)}&body=${encodeURIComponent(body)}`;
    setState("mailto");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    d.source = window.location.pathname + window.location.search;
    setState("sending");
    setError("");
    let res;
    try {
      res = await fetch("/api/quote", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
    } catch {
      return openMail(d);
    }
    const out = await res.json().catch(() => null);
    if (res.ok && out?.ok) {
      form.reset();
      return setState("sent");
    }
    if (res.status === 400 && out?.error) {
      setError(out.error);
      return setState("error");
    }
    openMail(d);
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
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Send inquiry"}
      </button>
      {state === "sent" && <p className="form-msg form-msg--ok">Thank you! Your request has been received. We will contact you within one working day.</p>}
      {state === "mailto" && <p className="form-msg">Your email app should open with the message ready. If it doesn&apos;t, email us at {company.email}.</p>}
      {state === "error" && <p className="form-msg form-msg--err">{error}</p>}
    </form>
  );
}
