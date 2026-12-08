"use client";

import { useMemo, useState } from "react";

export default function FAQExplorer({ items }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const categories = useMemo(() => ["All topics", ...new Set(items.map((item) => item.category).filter(Boolean))], [items]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === "All topics" || item.category === category;
      const searchable = (item.q + " " + item.a + " " + (item.category || "")).toLowerCase();
      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [items, query, category]);

  return (
    <div className="faq-explorer mt-9">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="sr-only">Search frequently asked questions</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search GST, ITR, VAT, pricing..." className="w-full rounded-lg border border-silver bg-white px-4 py-3 text-sm text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/15" />
        </label>
        <label className="block">
          <span className="sr-only">Filter FAQs by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-lg border border-silver bg-white px-4 py-3 text-sm text-navy outline-none focus:border-gold sm:min-w-56">
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-xs text-navy/55" aria-live="polite">{filtered.length} matching {filtered.length === 1 ? "answer" : "answers"}</p>
      {filtered.length ? (
        <div className="mt-4 space-y-3">
          {filtered.map((item, index) => (
            <details key={item.q} className="faq-explorer__item group rounded-xl border border-silver/70 bg-white p-5">
              <summary className="flex cursor-pointer list-none items-start gap-3 pr-2 font-semibold text-navy">
                <span className="faq-explorer__number">{String(index + 1).padStart(2, "0")}</span>
                <span className="flex-1">{item.q}</span>
                <span className="faq-explorer__plus" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 pl-10 text-sm leading-7 text-navy/75">{item.a}</p>
              <p className="mt-3 pl-10 text-[10px] font-bold uppercase tracking-[.14em] text-gold-dark">{item.category}</p>
            </details>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-silver bg-white px-6 py-10 text-center">
          <p className="font-display text-lg font-semibold text-navy">No matching questions</p>
          <p className="mt-2 text-sm text-navy/60">Try another search term or select a different category.</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("All topics"); }} className="mt-4 text-sm font-semibold text-gold-dark underline underline-offset-4">Clear filters</button>
        </div>
      )}
    </div>
  );
}
