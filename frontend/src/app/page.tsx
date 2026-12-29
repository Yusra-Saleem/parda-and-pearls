import React from "react";
import Link from "next/link";
import { HeroShowcase } from "@/components/HeroShowcase";
import { HomeCollectionGrid } from "@/components/HomeCollectionGrid";
import { SpotlightSection } from "@/components/SpotlightSection";
import { FabricAtelierSection } from "@/components/FabricAtelierSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ArrowRightIcon } from "@/components/Icons";

const HIGHLIGHTS = [
  { num: "01", title: "Modest & Easy", desc: "Clean cuts that keep you covered comfortably." },
  { num: "02", title: "Calm Matte Fabrics", desc: "Soft silk-crepe, Korean Nida & organza." },
  { num: "03", title: "Personal Ordering", desc: "Quick replies & ordering right on WhatsApp." },
];

export default function HomePage() {
  return (
    <div id="top" className="bg-silk-ivory">
      {/* 1. Interactive Couture Hero Showcase */}
      <HeroShowcase />

      {/* 2. Luxury Deep-Maroon Ruled Value Strip (Replaces flat beige strip) */}
      <section className="bg-oxblood-deep text-silk-ivory border-b border-champagne-border/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-champagne-border/20">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.num}
              className="group relative py-4.5 sm:py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-center gap-3.5 transition-colors duration-300 hover:bg-oxblood/50"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-champagne-soft scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100"
              />
              <span className="font-display italic text-[1.25rem] font-medium text-champagne-soft tabular-nums shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
                {item.num}
              </span>
              <div className="min-w-0">
                <h2 className="text-[13.5px] font-semibold tracking-[0.02em] text-silk-ivory leading-tight">
                  {item.title}
                </h2>
                <p className="text-[12.5px] text-silk-ivory/74 mt-0.5 leading-snug truncate">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Compact Creative Asymmetric Product Cards Spread */}
      <HomeCollectionGrid />

      {/* 4. High-Level Luxury Spotlight · PP-03 (Layl Black Nida) */}
      <SpotlightSection />

      {/* 5. 3-Column Tactile Fabric Swatch Sheet */}
      <FabricAtelierSection />

      {/* 6. Creative Asymmetric Style Gallery Mosaic (Rich Hover Effects) */}
      <section className="py-12 md:py-16 bg-silk-ivory border-b border-limestone">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
          <div className="flex items-end justify-between gap-4 pb-5 border-b border-limestone mb-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-champagne mb-1 flex items-center gap-2">
                <span className="inline-block w-4 h-px bg-champagne-border" />
                <span>Visual Edit</span>
              </p>
              <h2 className="font-display text-[1.85rem] md:text-[2.3rem] leading-[1.1] font-semibold text-ink">
                Style <span className="italic font-medium text-oxblood">Gallery</span>
              </h2>
            </div>
            <Link
              href="/collections"
              className="hairline-link text-[13px] font-semibold text-oxblood shrink-0"
            >
              All Abayas
              <ArrowRightIcon size={13} />
            </Link>
          </div>

          {/* Desktop 12-Col Equal-Height Mosaic */}
          <div className="hidden md:grid md:grid-cols-12 md:h-[420px] lg:h-[450px] gap-4">
            <Link
              href="/product/marjan-open-abaya"
              className="group md:col-span-4 relative overflow-hidden border border-limestone/80 hover:border-oxblood/50 transition-colors bg-parchment h-full min-h-0"
            >
              <img
                src="/images/abaya-oxblood.jpg"
                alt="Marjan maroon abaya"
                loading="lazy"
                className="w-full h-full object-cover object-[center_16%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/85 via-oxblood-deep/35 to-transparent px-4 py-3.5 flex items-baseline justify-between text-silk-ivory transition-transform duration-300">
                <span className="font-display text-[1.1rem] font-semibold">01 · Marjan</span>
                <span className="text-[11.5px] text-champagne-soft transition-transform duration-300 group-hover:translate-x-0.5">
                  Explore →
                </span>
              </div>
            </Link>

            <div className="md:col-span-5 grid grid-rows-[1fr_auto] gap-4 h-full min-h-0">
              <div className="grid grid-cols-2 gap-4 min-h-0">
                <Link
                  href="/product/noor-ivory-bisht"
                  className="group relative overflow-hidden border border-limestone/80 hover:border-oxblood/50 transition-colors bg-parchment h-full min-h-0"
                >
                  <img
                    src="/images/abaya-ivory.jpg"
                    alt="Noor ivory bisht"
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_16%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3.5 py-2.5 flex items-baseline justify-between text-silk-ivory">
                    <span className="font-display text-[0.98rem] font-semibold">02 · Noor</span>
                  </div>
                </Link>

                <Link
                  href="/product/sahar-organza-set"
                  className="group relative overflow-hidden border border-limestone/80 hover:border-oxblood/50 transition-colors bg-parchment h-full min-h-0"
                >
                  <img
                    src="/images/abaya-champagne.jpg"
                    alt="Sahar champagne organza"
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_16%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3.5 py-2.5 flex items-baseline justify-between text-silk-ivory">
                    <span className="font-display text-[0.98rem] font-semibold">04 · Sahar</span>
                  </div>
                </Link>
              </div>

              <div className="border border-limestone bg-parchment px-5 py-3.5 flex items-center justify-between gap-4">
                <p className="font-display italic text-[1.08rem] text-ink truncate">
                  Maroon, ivory, black &amp; warm neutrals.
                </p>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-champagne shrink-0">
                  Parda &amp; Pearls
                </span>
              </div>
            </div>

            <div className="md:col-span-3 grid grid-rows-2 gap-4 h-full min-h-0">
              <Link
                href="/product/layl-black-nida"
                className="group relative overflow-hidden border border-limestone/80 hover:border-oxblood/50 transition-colors bg-parchment h-full min-h-0"
              >
                <img
                  src="/images/abaya-noir.jpg"
                  alt="Layl black Nida"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3.5 py-2 text-silk-ivory">
                  <span className="font-display text-[0.95rem] font-semibold">03 · Layl</span>
                </div>
              </Link>

              <Link
                href="/product/mah-e-gul-plum"
                className="group relative overflow-hidden border border-limestone/80 hover:border-oxblood/50 transition-colors bg-parchment h-full min-h-0"
              >
                <img
                  src="/images/abaya-plum.jpg"
                  alt="Mah-e-Gul plum abaya"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3.5 py-2 text-silk-ivory">
                  <span className="font-display text-[0.95rem] font-semibold">06 · Mah-e-Gul</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile Compact Aligned Mini-Mosaic */}
          <div className="grid grid-cols-12 gap-3 md:hidden">
            <Link
              href="/product/marjan-open-abaya"
              className="col-span-7 aspect-[4/4.2] relative overflow-hidden border border-limestone/80 bg-parchment"
            >
              <img
                src="/images/abaya-oxblood.jpg"
                alt="Marjan"
                loading="lazy"
                className="w-full h-full object-cover object-[center_16%]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3 py-2 font-display text-[0.92rem] font-semibold text-silk-ivory">
                Marjan
              </span>
            </Link>

            <Link
              href="/product/noor-ivory-bisht"
              className="col-span-5 aspect-[4/5.9] relative overflow-hidden border border-limestone/80 bg-parchment"
            >
              <img
                src="/images/abaya-ivory.jpg"
                alt="Noor"
                loading="lazy"
                className="w-full h-full object-cover object-[center_16%]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-2.5 py-2 font-display text-[0.92rem] font-semibold text-silk-ivory">
                Noor
              </span>
            </Link>

            <Link
              href="/product/layl-black-nida"
              className="col-span-5 aspect-[4/4.6] relative overflow-hidden border border-limestone/80 bg-parchment"
            >
              <img
                src="/images/abaya-noir.jpg"
                alt="Layl"
                loading="lazy"
                className="w-full h-full object-cover object-[center_16%]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-2.5 py-2 font-display text-[0.92rem] font-semibold text-silk-ivory">
                Layl
              </span>
            </Link>

            <Link
              href="/product/mah-e-gul-plum"
              className="col-span-7 aspect-[4/3.25] relative overflow-hidden border border-limestone/80 bg-parchment"
            >
              <img
                src="/images/abaya-plum.jpg"
                alt="Mah-e-Gul"
                loading="lazy"
                className="w-full h-full object-cover object-[center_18%]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oxblood-deep/80 to-transparent px-3 py-2 font-display text-[0.92rem] font-semibold text-silk-ivory">
                Mah-e-Gul
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Framed Deep Maroon WhatsApp Invitation Band */}
      <AppointmentSection />
    </div>
  );
}
