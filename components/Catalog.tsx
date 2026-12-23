"use client";

import { useState } from "react";
import { categories, supplements, type Category } from "@/lib/supplements";
import { SupplementCard } from "./SupplementCard";

const filters = ["All", ...categories] as const;

export function Catalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const term = query.trim().toLowerCase();
  const results = supplements.filter(
    (s) =>
      (category === "All" || s.category === category) &&
      `${s.name} ${s.purpose}`.toLowerCase().includes(term),
  );

  function clearFilters() {
    setQuery("");
    setCategory("All");
    document.getElementById("search")?.focus();
  }

  return (
    <section className="catalog" id="discover" aria-labelledby="discover-title">
      <h2 id="discover-title">Discover</h2>

      <div className="filters">
        <div className="search" role="search">
          <label htmlFor="search">Search by name or purpose</label>
          <input
            id="search"
            type="search"
            placeholder="Try “sleep” or “bones”"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="chips" role="group" aria-label="Filter by category">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? "supplement" : "supplements"}
      </p>

      {results.length > 0 ? (
        <ul className="card-grid">
          {results.map((supplement) => (
            <li key={supplement.id}>
              <SupplementCard supplement={supplement} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <p>Nothing matches that search. Try a shorter word or another category.</p>
          <button type="button" className="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
