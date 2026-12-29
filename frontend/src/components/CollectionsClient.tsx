"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AbayaCategory, PRODUCTS } from "@/data/catalog";
import { ProductCard } from "./ProductCard";

const CATEGORIES: AbayaCategory[] = ["All", "Open Abayas", "Bisht", "Kimono"];
type SortOption = "default" | "price-asc" | "price-desc";

export function CollectionsClient() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("category") as AbayaCategory | null) || "All";

  const [category, setCategory] = useState<AbayaCategory>(
    CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [sort, setSort] = useState<SortOption>("default");

  useEffect(() => {
    const paramCat = searchParams.get("category") as AbayaCategory | null;
    if (paramCat && CATEGORIES.includes(paramCat)) setCategory(paramCat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const list =
      category === "All" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === category);
    if (sort === "price-asc") list.sort((a, b) => a.pricePKR - b.pricePKR);
    if (sort === "price-desc") list.sort((a, b) => b.pricePKR - a.pricePKR);
    return list;
  }, [category, sort]);

  return (
    <div className="bg-silk-ivory min-h-[70vh]">
      <section className="border-b border-limestone bg-parchment/50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 py-10 md:py-14">
          <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-champagne mb-1.5">
            Parda &amp; Pearls
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h1 className="font-display text-[2.2rem] md:text-[3.1rem] leading-[1.08] font-semibold text-ink">
              All Abayas
            </h1>
            <p className="text-[14.5px] text-ink-muted max-w-sm">
              Tap any piece to see details or order directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-limestone bg-silk-ivory sticky top-[64px] md:top-[72px] z-30">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5 overflow-x-auto pb-0.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative pb-1 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                    active ? "text-oxblood font-semibold" : "text-ink-subtle font-medium hover:text-ink"
                  }`}
                >
                  {cat}
                  {active && <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-oxblood" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[13px] text-ink-subtle">
            <label className="flex items-center gap-2">
              <span>Sort:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="bg-transparent border-b border-limestone focus:border-oxblood py-0.5 text-ink focus:outline-none cursor-pointer"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Low to High</option>
                <option value="price-desc">High to Low</option>
              </select>
            </label>
            <span className="tabular-nums text-ink-muted">{filtered.length}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 py-8 md:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 md:gap-x-6">
          {filtered.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              variant={idx % 2 === 1 ? "framed" : "default"}
              aspectClass="aspect-[4/4.2]"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
