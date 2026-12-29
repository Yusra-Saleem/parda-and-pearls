"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AbayaCategory, PRODUCTS } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { ArrowRightIcon } from "./Icons";

const CATEGORIES: AbayaCategory[] = ["All", "Open Abayas", "Bisht", "Kimono"];

export function HomeCollectionGrid() {
  const [activeCategory, setActiveCategory] = useState<AbayaCategory>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const showEditorialSpread = activeCategory === "All" && filtered.length === 6;

  return (
    <section
      id="abayas"
      className="py-10 md:py-14 border-b border-limestone bg-silk-ivory overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        {/* Compact Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-limestone">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-champagne mb-1 flex items-center gap-2">
              <span className="inline-block w-4 h-px bg-champagne-border" />
              <span>Collection</span>
            </p>
            <h2 className="font-display text-[1.85rem] md:text-[2.35rem] leading-[1.1] font-semibold text-ink">
              Our <span className="italic text-oxblood font-medium">Abayas</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter abayas"
            className="flex items-center gap-5 overflow-x-auto pb-0.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative pb-1 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                    active ? "text-oxblood font-semibold" : "text-ink-subtle font-medium hover:text-ink"
                  }`}
                >
                  {cat}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-oxblood transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Asymmetric Editorial Spread */}
        {showEditorialSpread ? (
          <div className="mt-7 md:mt-9 space-y-7 md:space-y-9">
            {/* Desktop Spread 1 — tight heights, gentle vertical stagger */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 pt-7">
                <ProductCard product={filtered[0]} index={0} aspectClass="aspect-[4/4.2]" />
              </div>

              <div className="lg:col-span-1 flex justify-center self-stretch py-1" aria-hidden="true">
                <div className="w-px h-full bg-limestone/80" />
              </div>

              <div className="lg:col-span-4">
                <ProductCard
                  product={filtered[1]}
                  index={1}
                  variant="matted"
                  aspectClass="aspect-[4/3.6]"
                />
              </div>

              <div className="lg:col-span-1 flex justify-center self-stretch py-1" aria-hidden="true">
                <div className="w-px h-full bg-limestone/80" />
              </div>

              <div className="lg:col-span-3 pt-3">
                <ProductCard
                  product={filtered[2]}
                  index={2}
                  variant="framed"
                  aspectClass="aspect-[4/4.2]"
                />
              </div>
            </div>

            {/* Subtle slim hairline divider */}
            <div className="hidden lg:flex items-center gap-5 text-ink-subtle">
              <span className="h-px flex-1 bg-limestone" />
              <span className="font-display italic text-[0.98rem] text-oxblood">
                Calm cuts · Clean stitching · Matching hijab included
              </span>
              <span className="h-px flex-1 bg-limestone" />
            </div>

            {/* Desktop Spread 2 — balanced 3-card asymmetric wave matching Spread 1 */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 pt-2">
                <ProductCard
                  product={filtered[3]}
                  index={3}
                  variant="framed"
                  aspectClass="aspect-[4/4.2]"
                />
              </div>

              <div className="lg:col-span-1 flex justify-center self-stretch py-1" aria-hidden="true">
                <div className="w-px h-full bg-limestone/80" />
              </div>

              <div className="lg:col-span-4 pt-6">
                <ProductCard
                  product={filtered[4]}
                  index={4}
                  aspectClass="aspect-[4/3.6]"
                />
              </div>

              <div className="lg:col-span-1 flex justify-center self-stretch py-1" aria-hidden="true">
                <div className="w-px h-full bg-limestone/80" />
              </div>

              <div className="lg:col-span-3">
                <ProductCard
                  product={filtered[5]}
                  index={5}
                  variant="matted"
                  aspectClass="aspect-[4/4]"
                />
              </div>
            </div>

            {/* Mobile & Tablet — compact staggered 2-column rhythm */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 lg:hidden items-start">
              <div className="space-y-5">
                <ProductCard product={filtered[0]} index={0} aspectClass="aspect-[4/4.2]" />
                <ProductCard product={filtered[2]} index={2} variant="framed" aspectClass="aspect-[4/4.2]" />
                <ProductCard product={filtered[4]} index={4} aspectClass="aspect-[4/4.2]" />
              </div>

              <div className="space-y-5 pt-4 sm:pt-6">
                <ProductCard product={filtered[1]} index={1} variant="matted" aspectClass="aspect-[4/4.1]" />
                <ProductCard product={filtered[3]} index={3} aspectClass="aspect-[4/4.2]" />
                <ProductCard product={filtered[5]} index={5} variant="matted" aspectClass="aspect-[4/4.1]" />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-x-5 md:gap-x-6">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                variant={idx % 2 === 1 ? "framed" : "default"}
                aspectClass="aspect-[4/4.25]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
