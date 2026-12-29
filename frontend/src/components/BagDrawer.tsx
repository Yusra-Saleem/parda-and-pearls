"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatPKR } from "@/data/catalog";
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "./Icons";

export function BagDrawer() {
  const {
    isBagOpen,
    closeBag,
    bag,
    bagCount,
    bagSubtotalPKR,
    updateQuantity,
    removeItem,
    clearBag,
  } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isBagOpen && !dialog.open) dialog.showModal();
    else if (!isBagOpen && dialog.open) dialog.close();
  }, [isBagOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => closeBag();
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => dialog.removeEventListener("close", handleClose);
  }, [closeBag]);

  const orderLines = bag
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.product.shortFabric}) — Qty ${item.quantity} · ${formatPKR(
          item.product.pricePKR * item.quantity
        )}`
    )
    .join("\n");

  const whatsappOrderUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I would like to order:\n\n${orderLines}\n\nTotal: ${formatPKR(
      bagSubtotalPKR
    )}\n\nPlease share delivery details.`
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bag-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="atelier-drawer"
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-limestone">
        <div>
          <h2 id="bag-drawer-title" className="font-display text-[1.5rem] font-semibold text-ink">
            Order Bag
          </h2>
          <p className="text-[12.5px] text-ink-subtle tabular-nums">
            {bagCount} {bagCount === 1 ? "item" : "items"}
          </p>
        </div>
        <button
          type="button"
          onClick={closeBag}
          aria-label="Close bag"
          className="w-9 h-9 -mr-1.5 flex items-center justify-center text-ink hover:text-oxblood cursor-pointer"
        >
          <CloseIcon size={19} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {bag.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-start gap-4 py-12">
            <p className="font-display text-[1.55rem] font-semibold text-ink">
              Your bag is empty.
            </p>
            <p className="text-[14px] text-ink-muted max-w-xs leading-relaxed">
              Add your favourite abayas here and send your order in one tap on WhatsApp.
            </p>
            <Link
              href="/collections"
              onClick={closeBag}
              className="mt-2 px-6 py-3 bg-oxblood text-silk-ivory text-[12.5px] font-semibold tracking-[0.06em] uppercase hover:bg-oxblood-mid transition-colors"
            >
              Browse Abayas
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-limestone">
            {bag.map((item) => (
              <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                <Link
                  href={`/product/${item.product.slug}`}
                  onClick={closeBag}
                  className="shrink-0 w-[74px] aspect-[3/4] bg-parchment overflow-hidden border border-limestone"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={closeBag}
                        className="font-display text-[1.12rem] font-semibold text-ink hover:text-oxblood truncate"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[11.5px] text-ink-subtle hover:text-oxblood cursor-pointer underline underline-offset-4 shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-[12.5px] text-ink-muted mt-0.5">
                      {item.product.shortFabric}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-limestone">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="w-8 h-8 flex items-center justify-center text-ink hover:bg-parchment cursor-pointer"
                      >
                        <MinusIcon size={11} />
                      </button>
                      <span className="w-7 text-center text-[12.5px] font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="w-8 h-8 flex items-center justify-center text-ink hover:bg-parchment cursor-pointer"
                      >
                        <PlusIcon size={11} />
                      </button>
                    </div>

                    <p className="text-[13.5px] font-semibold tabular-nums text-oxblood">
                      {formatPKR(item.product.pricePKR * item.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {bag.length > 0 && (
        <div className="px-6 py-5 border-t border-limestone bg-silk-ivory space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[13.5px] font-medium text-ink-muted">Total</span>
            <span className="font-display text-[1.5rem] font-semibold tabular-nums text-oxblood">
              {formatPKR(bagSubtotalPKR)}
            </span>
          </div>
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 bg-oxblood text-silk-ivory text-[12.5px] font-semibold tracking-[0.06em] uppercase hover:bg-oxblood-mid transition-colors flex items-center justify-center gap-2"
          >
            <WhatsAppIcon size={15} />
            Send Order on WhatsApp
          </a>
          <button
            type="button"
            onClick={clearBag}
            className="w-full text-[12px] text-ink-subtle hover:text-oxblood cursor-pointer pt-0.5"
          >
            Clear bag
          </button>
        </div>
      )}
    </dialog>
  );
}
