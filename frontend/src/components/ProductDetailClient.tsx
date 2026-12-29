"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AbayaProduct, buildWhatsAppUrl, formatPKR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import { MinusIcon, PlusIcon, WhatsAppIcon } from "./Icons";

interface ProductDetailClientProps {
  product: AbayaProduct;
  related: AbayaProduct[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToBag } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string>("details");

  const toggleAccordion = (id: string) =>
    setOpenAccordion((prev) => (prev === id ? "" : id));

  const waOrderUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I would like to order ${product.name} (${product.shortFabric}, ${formatPKR(
      product.pricePKR
    )}). Please share availability and delivery details.`
  );

  return (
    <div className="bg-silk-ivory pb-20 lg:pb-0">
      <div className="border-b border-limestone">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 h-11 flex items-center gap-2.5 text-[12.5px] font-medium text-ink-subtle">
          <Link href="/" className="hover:text-oxblood transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-oxblood transition-colors">
            Abayas
          </Link>
          <span>/</span>
          <span className="text-ink truncate">{product.name}</span>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Photography */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 aspect-[3/4] overflow-hidden border border-limestone bg-parchment">
              <img
                src={product.image}
                alt={`${product.name} — ${product.shortFabric}`}
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-4">
              <div className="aspect-[3/4] sm:aspect-square overflow-hidden border border-limestone bg-parchment">
                <img
                  src={product.hoverImage}
                  alt={`Close detail of ${product.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="border border-limestone bg-parchment p-4 flex flex-col justify-between">
                <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-champagne">
                  Fabric
                </p>
                <p className="font-display text-[1.1rem] font-semibold text-ink">
                  {product.fabric}
                </p>
                <p className="text-[12px] text-ink-muted">{product.colorName}</p>
              </div>
            </div>
          </div>

          {/* Sticky Details */}
          <div className="lg:col-span-6 lg:sticky lg:top-[90px] max-w-lg">
            <p className="text-[11.5px] font-semibold tracking-[0.1em] uppercase text-champagne mb-1.5">
              {product.code} · {product.category}
            </p>
            <h1 className="font-display text-[2.2rem] md:text-[2.8rem] leading-[1.08] font-semibold text-ink">
              {product.name}
            </h1>
            <p className="mt-1.5 text-[15px] text-ink-muted">{product.subtitle}</p>

            <div className="mt-5 flex items-baseline justify-between gap-3 border-y border-limestone py-4">
              <span className="font-display text-[1.8rem] font-semibold tabular-nums text-oxblood">
                {formatPKR(product.pricePKR)}
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-ink">
                <span
                  className="w-3.5 h-3.5 border border-ink/25 inline-block"
                  style={{ backgroundColor: product.colorHex }}
                />
                {product.colorName}
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-[1.75] text-ink-muted">{product.description}</p>

            <div className="mt-6 space-y-3">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 bg-oxblood text-silk-ivory text-[13px] font-semibold tracking-[0.06em] uppercase hover:bg-oxblood-mid transition-colors flex items-center justify-center gap-2.5"
              >
                <WhatsAppIcon size={16} />
                Order on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => addToBag(product, true)}
                className="w-full h-11 border border-oxblood text-oxblood text-[13px] font-semibold tracking-[0.06em] uppercase hover:bg-parchment transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
            </div>

            <p className="mt-3 text-[13px] text-ink-muted">
              {product.includesInnerSlip
                ? "Includes matching inner slip & hijab."
                : "Includes matching hijab."}
            </p>

            <div className="mt-7 border-t border-limestone divide-y divide-limestone">
              {[
                {
                  id: "details",
                  title: "Details",
                  content: (
                    <ul className="space-y-1.5 text-[14px] text-ink-muted leading-relaxed list-disc pl-5">
                      {product.highlights.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "care",
                  title: "Wash & Care",
                  content: (
                    <p className="text-[14px] text-ink-muted leading-relaxed">{product.care}</p>
                  ),
                },
                {
                  id: "order",
                  title: "How to Order",
                  content: (
                    <p className="text-[14px] text-ink-muted leading-relaxed">
                      Tap Order on WhatsApp to message us directly. We will confirm stock and
                      delivery details for your city.
                    </p>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => toggleAccordion(acc.id)}
                      aria-expanded={isOpen}
                      className="w-full py-3.5 flex items-center justify-between text-[14px] font-semibold text-ink hover:text-oxblood cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      {isOpen ? <MinusIcon size={13} /> : <PlusIcon size={13} />}
                    </button>
                    {isOpen && <div className="pb-4">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-limestone py-12 md:py-16 bg-parchment/40">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
          <h2 className="font-display text-[1.75rem] md:text-[2.2rem] font-semibold text-ink mb-7">
            More to See
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-x-5 md:gap-x-6">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} aspectClass="aspect-[4/4.2]" />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky mobile bottom WhatsApp bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-silk-ivory border-t border-limestone px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[12px] text-ink-subtle truncate">{product.name}</p>
          <p className="font-display text-[1.15rem] font-semibold tabular-nums text-oxblood leading-tight">
            {formatPKR(product.pricePKR)}
          </p>
        </div>
        <a
          href={waOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 h-10 px-5 bg-oxblood text-silk-ivory text-[12px] font-semibold tracking-[0.05em] uppercase flex items-center gap-2"
        >
          <WhatsAppIcon size={14} />
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}
