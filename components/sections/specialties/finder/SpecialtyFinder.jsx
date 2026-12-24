"use client";
import { useRef, useState } from "react";
import { queueRefresh } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  Search field and filter buttons over a grid of <SpecialtyCard> children,
  from styles/specialties.css. The first filter shows every card. Cards are
  hidden in place, so they stay server-rendered; `empty` shows when nothing
  matches. The page height changes, so the scroll triggers are measured
  again and the cards that move into view build.

  Usage:
    <SpecialtyFinder placeholder="Search..." filters={["All", "Surgical"]} empty={<p>None</p>}>
      <SpecialtyCard ... />
    </SpecialtyFinder>
*/
export default function SpecialtyFinder({ placeholder, filters, empty, children }) {
  const grid = useRef(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(filters[0]);
  const [isEmpty, setIsEmpty] = useState(false);

  function apply(nextQuery, nextFilter) {
    const words = nextQuery.trim().toLowerCase();
    let shown = 0;
    grid.current.querySelectorAll("[data-specialty]").forEach((card) => {
      const inFilter = nextFilter === filters[0] || card.dataset.specialty === nextFilter;
      const match = inFilter && card.dataset.search.includes(words);
      card.hidden = !match;
      if (match) shown += 1;
    });
    setQuery(nextQuery);
    setFilter(nextFilter);
    setIsEmpty(shown === 0);
    queueRefresh();
  }

  return (
    <div>
      <div className="specialty-finder-bar" data-build="fill">
        <input
          type="search"
          className="form-input neu-inset-sm specialty-search"
          placeholder={placeholder}
          aria-label={placeholder}
          value={query}
          onChange={(event) => apply(event.target.value, filter)}
        />
        <div className="flex flex-wrap gap-3">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={cn("filter-button", name === filter ? "filter-button-active neu-inset-sm" : "neu-raised-sm")}
              aria-pressed={name === filter}
              onClick={() => apply(query, name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div ref={grid} className="specialty-grid">
        {children}
      </div>
      <div aria-live="polite">{isEmpty && empty}</div>
    </div>
  );
}
