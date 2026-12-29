"use client";

import React from "react";
import Link from "next/link";
import { AbayaProduct, buildWhatsAppUrl, formatPKR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PlusIcon, WhatsAppIcon } from "./Icons";

interface ProductCardProps {
  product: AbayaProduct;
  index?: number;
  variant?: "default" | "matted" | "framed";
  aspectClass?: string;
}

export function ProductCard({
  product,
  index,
  variant = "default",
  aspectClass = "aspect-[4/4.25]",
}: ProductCardProps) {
  const { openQuickView } = useStore();
  const num = index !== undefined ? `0${index + 1}`.slice(-2) : undefined;
  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I would like to order ${product.name} (${product.shortFabric}, ${formatPKR(product.pricePKR)}).`
  );

  const isMatted = variant === "matted";
  const isFramed = variant === "framed";

  return (
    <article
      className={`group flex flex-col relative transition-all duration-300 ease-out md:hover:-translate-y-1 ${
        isMatted
          ? "bg-parchment border border-limestone hover:border-oxblood/50 p-2.5 sm:p-3.5"
          : ""
      }`}
    >
      <div className={`relative ${isFramed ? "pb-1.5 pr-1.5 sm:pb-2 sm:pr-2" : ""}`}>
        {isFramed && (
          <div
            aria-hidden="true"
            className="absolute inset-0 top-1.5 left-1.5 sm:top-2 sm:left-2 border border-champagne-border/70 pointer-events-none transition-all duration-400 ease-out group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-oxblood/60"
          />
        )}

        <div
          className={`relative ${aspectClass} w-full overflow-hidden bg-parchment border border-limestone/85 group-hover:border-oxblood/45 transition-colors duration-300`}
        >
          <Link href={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={`${product.name} — ${product.shortFabric}`}
              loading="lazy"
              className="w-full h-full object-cover object-[center_18%] transition-all duration-[700ms] ease-out group-hover:scale-[1.05] group-hover:opacity-0"
            />
            <img
              src={product.hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover scale-[1.04] opacity-0 transition-all duration-[550ms] ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          </Link>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-2 right-2 w-7 h-7 sm:w-8 sm:h-8 bg-silk-ivory/96 text-oxblood border border-limestone flex items-center justify-center opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-300 hover:bg-oxblood hover:text-silk-ivory hover:border-oxblood cursor-pointer"
          >
            <PlusIcon size={12} />
          </button>
        </div>
      </div>

      {/* Caption bar with animated bottom underline sweep */}
      <div className={`${isMatted ? "pt-3" : "pt-2.5"} flex flex-col gap-0.5`}>
        <div className="flex items-baseline justify-between gap-2">
          <Link href={`/product/${product.slug}`} className="flex items-baseline gap-1.5 min-w-0">
            {num && (
              <span className="text-[10.5px] font-medium text-champagne tabular-nums shrink-0">
                {num}
              </span>
            )}
            <span className="font-display text-[1.02rem] sm:text-[1.14rem] font-semibold text-ink group-hover:text-oxblood transition-colors truncate">
              {product.name}
            </span>
          </Link>
          <span className="text-[11.5px] sm:text-[12.5px] font-semibold tabular-nums text-oxblood shrink-0">
            {formatPKR(product.pricePKR)}
          </span>
        </div>

        <div className="relative mt-1 pt-1.5 border-t border-limestone/70 flex items-center justify-between gap-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px left-0 h-px w-0 bg-oxblood transition-all duration-500 ease-out group-hover:w-full"
          />
          <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted truncate">
            <span
              className="w-2 h-2 border border-ink/25 shrink-0 transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: product.colorHex }}
              aria-hidden="true"
            />
            <span className="truncate">{product.shortFabric}</span>
          </span>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-oxblood hover:text-champagne transition-all duration-200 shrink-0 group-hover:translate-x-0.5"
          >
            <WhatsAppIcon size={11} />
            <span>Order</span>
          </a>
        </div>
      </div>
    </article>
  );
}
