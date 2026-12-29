"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatPKR } from "@/data/catalog";
import { ArrowRightIcon, CloseIcon, WhatsAppIcon } from "./Icons";

export function QuickViewDialog() {
  const { quickViewProduct, closeQuickView, addToBag } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (quickViewProduct && !dialog.open) dialog.showModal();
    else if (!quickViewProduct && dialog.open) dialog.close();
  }, [quickViewProduct]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => closeQuickView();
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [closeQuickView]);

  const waUrl = quickViewProduct
    ? buildWhatsAppUrl(
        `Assalam-o-Alaikum, I would like to order ${quickViewProduct.name} (${quickViewProduct.shortFabric}, ${formatPKR(quickViewProduct.pricePKR)}).`
      )
    : "#";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quickview-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="atelier-modal"
    >
      {quickViewProduct && (
        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[92dvh] overflow-y-auto">
          <div className="md:col-span-6 bg-parchment">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover object-top min-h-[280px] max-h-[380px] md:max-h-none"
            />
          </div>

          <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between bg-silk-ivory relative">
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-ink hover:text-oxblood cursor-pointer"
            >
              <CloseIcon size={19} />
            </button>

            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.08em] uppercase text-champagne mb-1">
                {quickViewProduct.code} · {quickViewProduct.category}
              </p>
              <h2
                id="quickview-title"
                className="font-display text-[1.9rem] font-semibold leading-tight text-ink pr-8"
              >
                {quickViewProduct.name}
              </h2>
              <p className="text-[14px] text-ink-muted mt-1">{quickViewProduct.subtitle}</p>
              <p className="font-display text-[1.5rem] font-semibold tabular-nums text-oxblood mt-3">
                {formatPKR(quickViewProduct.pricePKR)}
              </p>

              <p className="mt-4 pt-4 border-t border-limestone text-[14px] leading-[1.7] text-ink-muted">
                {quickViewProduct.description}
              </p>

              <div className="mt-4 space-y-1.5 text-[13.5px] text-ink-muted">
                <p>
                  <span className="text-ink font-semibold">Fabric:</span> {quickViewProduct.fabric}
                </p>
                <p>
                  <span className="text-ink font-semibold">Included:</span>{" "}
                  {quickViewProduct.includesInnerSlip
                    ? "Abaya, inner slip & matching hijab"
                    : "Abaya & matching hijab"}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-oxblood text-silk-ivory text-[12.5px] font-semibold tracking-[0.06em] uppercase hover:bg-oxblood-mid transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon size={15} />
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => addToBag(quickViewProduct, true)}
                className="w-full h-11 border border-oxblood text-oxblood text-[12.5px] font-semibold tracking-[0.06em] uppercase hover:bg-parchment transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="hairline-link text-[13px] font-semibold text-oxblood pt-1"
              >
                See Details
                <ArrowRightIcon size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
