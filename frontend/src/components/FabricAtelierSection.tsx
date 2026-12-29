"use client";

import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

const SWATCHES = [
  {
    num: "01",
    name: "Silk-Crepe",
    note: "Smooth matte finish with a soft, straight fall.",
    tag: "Breathable · Opaque",
    swatchHex: "#3D0814",
    image: "/images/craft-fabric.jpg",
    objectPos: "object-[18%_35%]",
    href: "/collections?category=Open+Abayas",
  },
  {
    num: "02",
    name: "Korean Nida",
    note: "Cool, airy feel against the skin with no harsh shine.",
    tag: "Lightweight · Matte",
    swatchHex: "#151213",
    image: "/images/campaign-noir.jpg",
    objectPos: "object-[72%_55%]",
    href: "/product/layl-black-nida",
  },
  {
    num: "03",
    name: "Pearl & Organza",
    note: "Hand-sewn ivory pearls paired with airy layered cloth.",
    tag: "Hand-Finished · Lined",
    swatchHex: "#EDE5D8",
    image: "/images/craft-pearls.jpg",
    objectPos: "object-[50%_50%]",
    href: "/product/sahar-organza-set",
  },
];

export function FabricAtelierSection() {
  return (
    <section className="py-11 md:py-14 bg-parchment border-y border-limestone">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-ink/15">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-oxblood mb-1 flex items-center gap-2">
              <span className="inline-block w-4 h-px bg-champagne-border" />
              <span>Fabrics &amp; Finish</span>
            </p>
            <h2 className="font-display text-[1.8rem] md:text-[2.25rem] leading-[1.1] font-semibold text-ink">
              What We <span className="italic font-medium text-oxblood">Work With</span>
            </h2>
          </div>

          <Link
            href="/atelier"
            className="hairline-link text-[13px] font-semibold text-oxblood shrink-0"
          >
            Our Fabrics
            <ArrowRightIcon size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/15 pt-2 md:-mx-6">
          {SWATCHES.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group flex md:flex-col gap-4 py-5 md:py-6 md:px-6 transition-colors duration-300 hover:bg-silk-ivory/65"
            >
              <div className="relative shrink-0 w-[108px] sm:w-[132px] md:w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden border border-limestone group-hover:border-oxblood/45 bg-stone transition-colors duration-300">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={`w-full h-full object-cover ${item.objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.07]`}
                />
              </div>

              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-champagne">
                      <span className="tabular-nums">{item.num}</span>
                      <span
                        className="w-2.5 h-2.5 border border-ink/25 inline-block transition-transform duration-300 group-hover:scale-125"
                        style={{ backgroundColor: item.swatchHex }}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[11px] font-medium text-ink-subtle truncate">
                      {item.tag}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[1.28rem] md:text-[1.42rem] font-semibold text-ink group-hover:text-oxblood transition-colors leading-tight">
                      {item.name}
                    </h3>
                    <ArrowRightIcon
                      size={14}
                      className="text-oxblood opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 shrink-0 hidden md:block"
                    />
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                    {item.note}
                  </p>
                </div>

                <div className="mt-4 h-px w-full bg-limestone relative overflow-hidden">
                  <span className="absolute inset-y-0 left-0 w-10 bg-oxblood transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
