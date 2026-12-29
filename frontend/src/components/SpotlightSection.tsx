"use client";

import React from "react";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/data/catalog";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function SpotlightSection() {
  const waUrl = buildWhatsAppUrl(
    "Assalam-o-Alaikum, I would like to ask about the Layl Black Nida abaya (PP-03, Rs. 26,500)."
  );

  return (
    <section className="relative bg-oxblood-deep text-silk-ivory overflow-hidden border-y border-champagne-border/25">
      {/* Subtle architectural ghost numeral in background */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-semibold text-[11rem] md:text-[15rem] lg:text-[18rem] leading-none text-champagne-soft/[0.05] absolute -top-6 left-4 lg:left-10"
      >
        03
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 py-11 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typography */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-champagne-soft flex items-center gap-2.5">
              <span className="inline-block w-6 h-px bg-champagne-soft/75" />
              <span>Spotlight · PP-03</span>
            </p>

            <h2 className="font-display text-[2.1rem] sm:text-[2.6rem] lg:text-[3rem] leading-[1.08] font-semibold text-silk-ivory">
              Layl Black{" "}
              <span className="italic font-medium text-champagne-soft">Nida</span>
            </h2>

            <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-silk-ivory/82 max-w-md">
              Two light layers of matte Korean Nida with neat hand-sewn pearls along each cuff —
              simple, calm, and comfortable to wear anywhere.
            </p>

            <div className="pt-2 pb-1 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-champagne-border/25 text-[14px]">
              <span className="font-display text-[1.45rem] font-semibold tabular-nums text-champagne-soft">
                Rs. 26,500
              </span>
              <span className="text-silk-ivory/65 text-[13px]">Matching black hijab included</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/product/layl-black-nida"
                className="group/btn px-6 py-3.5 bg-silk-ivory text-oxblood-deep hover:bg-champagne-soft transition-colors text-[12.5px] font-semibold tracking-[0.06em] uppercase inline-flex items-center gap-2"
              >
                <span>View Layl</span>
                <ArrowRightIcon
                  size={14}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 border border-champagne-soft/55 text-champagne-soft hover:border-silk-ivory hover:text-silk-ivory transition-colors text-[12.5px] font-semibold tracking-[0.05em] uppercase inline-flex items-center gap-2"
              >
                <WhatsAppIcon size={14} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Creative Dual-Layer Overlapping Editorial Composition */}
          <div className="lg:col-span-7 order-1 lg:order-2 group/spot relative pb-6 pl-4 sm:pl-12 lg:pl-16">
            {/* Decorative thin offset gold border frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 right-0 bottom-9 left-20 lg:left-24 border border-champagne-border/40 pointer-events-none transition-colors duration-500 group-hover/spot:border-champagne-soft/75"
            />

            {/* Main wide atmospheric image */}
            <Link
              href="/product/layl-black-nida"
              className="block relative aspect-[16/10] overflow-hidden border border-champagne-border/30 bg-oxblood"
            >
              <img
                src="/images/campaign-noir.jpg"
                alt="Layl Black Nida abaya beside deep maroon velvet curtain"
                loading="lazy"
                className="w-full h-full object-cover object-[72%_25%] transition-transform duration-[850ms] ease-out group-hover/spot:scale-[1.04]"
              />
            </Link>

            {/* Overlapping vertical silhouette inset */}
            <Link
              href="/product/layl-black-nida"
              aria-label="Inspect Layl Black Nida pearl cuff silhouette"
              className="block absolute left-0 bottom-0 w-[30%] sm:w-[27%] lg:w-[26%] aspect-[3/3.65] bg-oxblood-deep p-1.5 border border-champagne-soft/55 overflow-hidden transition-transform duration-500 ease-out group-hover/spot:-translate-y-1.5"
            >
              <div className="w-full h-full overflow-hidden">
                <img
                  src="/images/abaya-noir.jpg"
                  alt="Layl Black Nida sleeve pearl trim"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_20%] transition-transform duration-[850ms] ease-out group-hover/spot:scale-[1.06]"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
