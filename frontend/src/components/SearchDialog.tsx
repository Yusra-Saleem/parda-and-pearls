"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPKR } from "@/data/catalog";
import { CloseIcon, SearchIcon } from "./Icons";

const QUICK_TERMS = ["Maroon", "Ivory", "Black", "Nida", "Bisht", "Kimono"];

export function SearchDialog() {
  const { isSearchOpen, closeSearch } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isSearchOpen && !dialog.open) {
      dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 50);
    } else if (!isSearchOpen && dialog.open) {
      dialog.close();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      closeSearch();
      setQuery("");
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortFabric.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search abayas"
      {...({ closedby: "any" } as Record<string, string>)}
      className="atelier-search"
    >
      <div className="p-5 sm:p-7">
        {/* Clean compact search input */}
        <div className="flex items-center gap-3 border-b border-oxblood/40 focus-within:border-oxblood pb-3 transition-colors">
          <SearchIcon size={18} className="text-oxblood shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by colour, fabric, or style..."
            className="w-full bg-transparent text-[15px] sm:text-[16px] text-ink placeholder:text-ink-subtle/70 focus:outline-none focus-visible:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[12px] text-ink-subtle hover:text-oxblood cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-8 h-8 flex items-center justify-center text-ink hover:text-oxblood cursor-pointer shrink-0"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Quiet inline suggestions */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px]">
          <span className="text-ink-subtle">Try:</span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={`cursor-pointer pb-0.5 transition-colors ${
                query.toLowerCase() === term.toLowerCase()
                  ? "text-oxblood font-semibold border-b border-oxblood"
                  : "text-ink-muted hover:text-oxblood"
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Compact result row */}
        <div className="mt-5 pt-4 border-t border-limestone/80">
          {results.length === 0 ? (
            <p className="py-6 text-[14px] text-ink-muted text-center">
              Nothing found for “{query}”. Try another colour or fabric.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {results.slice(0, 4).map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="group block"
                >
                  <div className="aspect-[3/4] bg-parchment overflow-hidden border border-limestone/80 mb-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="font-display text-[1rem] font-semibold text-ink group-hover:text-oxblood truncate">
                    {product.name}
                  </p>
                  <p className="text-[12px] font-semibold text-oxblood tabular-nums">
                    {formatPKR(product.pricePKR)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
