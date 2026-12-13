"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq-item ${open === i ? "is-open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {q}
            <Icon name="plus" size={20} />
          </button>
          <div className="faq-a">
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
