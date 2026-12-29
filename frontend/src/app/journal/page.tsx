import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE_ARTICLES } from "@/data/catalog";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Care & Notes — Parda & Pearls",
  description: "Quick notes on caring for pearls, choosing fabrics, and pairing maroon and ivory.",
};

export default function JournalPage() {
  return (
    <div className="bg-silk-ivory">
      <section className="border-b border-limestone bg-parchment/50 py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
          <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-champagne mb-1.5">
            Helpful Notes
          </p>
          <h1 className="font-display text-[2.2rem] md:text-[3.1rem] leading-[1.08] font-semibold text-ink">
            Care &amp; Styling
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 divide-y divide-limestone">
        {GUIDE_ARTICLES.map((article, idx) => (
          <article
            key={article.slug}
            className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="aspect-[16/11] overflow-hidden border border-limestone bg-parchment">
                <img
                  src={article.image}
                  alt={article.title}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""} space-y-3`}>
              <h2 className="font-display text-[1.8rem] md:text-[2.2rem] leading-[1.15] font-semibold text-ink">
                {article.title}
              </h2>
              <p className="font-display italic text-[1.1rem] text-ink-muted">{article.excerpt}</p>
              <div className="pt-2 space-y-3 text-[14.5px] leading-[1.75] text-ink-muted max-w-2xl">
                {article.body.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/collections"
                  className="hairline-link text-[13.5px] font-semibold text-oxblood"
                >
                  Shop Abayas
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
