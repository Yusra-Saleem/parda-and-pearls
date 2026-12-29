import React from "react";
import { buildWhatsAppUrl } from "@/data/catalog";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function HeroShowcase() {
  const waUrl = buildWhatsAppUrl(
    "Assalam-o-Alaikum, I would like to ask about Parda & Pearls abayas."
  );

  return (
    <section className="relative w-full h-[64svh] min-h-[450px] max-h-[580px] lg:h-[74svh] lg:min-h-[520px] lg:max-h-[650px] overflow-hidden bg-oxblood-deep border-b border-champagne-border/25">
      {/* Single calm full-bleed campaign photograph — no product name overlay */}
      <img
        src="/images/hero-editorial.jpg"
        alt="Parda & Pearls modest fashion campaign"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-[74%_20%] sm:object-[70%_22%]"
      />

      {/* Restrained directional veil for sharp legibility on left / mobile bottom */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(22, 3, 8, 0.80) 0%, rgba(22, 3, 8, 0.42) 38%, rgba(22, 3, 8, 0.04) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(22, 3, 8, 0.12) 0%, rgba(22, 3, 8, 0.32) 45%, rgba(20, 3, 7, 0.88) 100%)",
        }}
      />

      {/* Minimal Left-Side Editorial Composition */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 h-full flex flex-col justify-end lg:justify-center pb-9 sm:pb-12 lg:pb-0">
        <div className="max-w-md lg:max-w-[490px] lg:pl-8 lg:border-l lg:border-champagne-soft/55">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne-soft mb-3">
            Parda &amp; Pearls
          </p>

          <h1 className="font-display text-[2.55rem] sm:text-[3.35rem] lg:text-[4.15rem] leading-[1.03] font-medium text-silk-ivory tracking-[-0.01em]">
            Modesty,
            <br />
            <span className="italic font-normal text-champagne-soft">quietly worn.</span>
          </h1>

          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-silk-ivory/86 max-w-sm">
            Thoughtfully tailored abayas in soft matte fabrics, made for everyday ease and grace.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
            <a
              href="#abayas"
              className="group/btn px-7 py-3.5 bg-silk-ivory text-oxblood-deep text-[12px] sm:text-[12.5px] font-semibold tracking-[0.08em] uppercase hover:bg-champagne-soft transition-colors inline-flex items-center gap-2.5"
            >
              <span>Shop Abayas</span>
              <ArrowRightIcon
                size={14}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hairline-link text-[13px] sm:text-[13.5px] font-medium text-silk-ivory hover:text-champagne-soft transition-colors"
            >
              <WhatsAppIcon size={14} />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
