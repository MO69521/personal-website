"use client";

import { useState } from "react";
import { WorkCard } from "@/components/WorkCard";
import { categories, works, type Category } from "@/content/works";

export function WorkGrid() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const count = (id: Category | "all") => (id === "all" ? works.length : works.filter((w) => w.categories.includes(id)).length);
  const shown = filter === "all" ? works : works.filter((w) => w.categories.includes(filter));

  return (
    <section className="work-list" aria-label="作品列表">
      <div className="work-filter" role="group" aria-label="按类型筛选作品">
        {categories.map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}<small>{count(c.id)}</small>
          </button>
        ))}
      </div>
      <div className="work-grid">
        {shown.map((work, i) => <WorkCard key={work.slug} work={work} wide={i === 0} priority={i === 0} />)}
      </div>
    </section>
  );
}
