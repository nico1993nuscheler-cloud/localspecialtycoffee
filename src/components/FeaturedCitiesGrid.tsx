"use client";

import Link from "@/components/Link";
import { useMemo, useState } from "react";
import type { City } from "@/lib/types";
import { ALL_CONTINENTS, getCityGeo, type Continent } from "@/lib/geography";
import { CityDiscoveryCard } from "./CityDiscoveryCard";

type CityWithCount = City & { _count: number };

export function FeaturedCitiesGrid({ cities }: { cities: CityWithCount[] }) {
  const [continent, setContinent] = useState<Continent | "all">("all");

  // Which continents actually have cities in our data — keep the rail tight
  const availableContinents = useMemo(() => {
    const set = new Set<Continent>();
    for (const c of cities) set.add(getCityGeo(c.slug).continent);
    return ALL_CONTINENTS.filter((c) => set.has(c));
  }, [cities]);

  // Top 6 by place count within the chosen continent (or globally)
  const visible = useMemo(() => {
    const pool = continent === "all"
      ? cities
      : cities.filter((c) => getCityGeo(c.slug).continent === continent);
    return [...pool].sort((a, b) => b._count - a._count).slice(0, 6);
  }, [cities, continent]);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter featured cities by continent">
        <button
          type="button"
          onClick={() => setContinent("all")}
          className={chipClass(continent === "all")}
          aria-pressed={continent === "all"}
        >
          All
        </button>
        {availableContinents.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setContinent(continent === c ? "all" : c)}
            className={chipClass(continent === c)}
            aria-pressed={continent === c}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="text-center text-muted py-12">
          No cities in {continent} yet — but we&apos;re adding new ones constantly.{" "}
          <Link href="/cities" className="text-coral underline">Browse all cities</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((city) => (
            <CityDiscoveryCard
              key={city.webflow_id}
              slug={city.slug}
              name={city.name}
              count={city._count}
              imageUrl={city.thumbnail_v2_url}
              excerpt={city.excerpt_short}
            />
          ))}
        </div>
      )}
    </>
  );
}

function chipClass(active: boolean) {
  const base = "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors";
  return active
    ? `${base} bg-coral text-white border-coral`
    : `${base} bg-white text-ink border-blush hover:border-coral`;
}
