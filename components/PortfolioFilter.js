"use client";
import { useState } from "react";
import { projects } from "@/data/site";
import ProjectCard from "./ProjectCard";

export default function PortfolioFilter() {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <div className="tabs" role="tablist">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} large />
        ))}
      </div>
    </>
  );
}
