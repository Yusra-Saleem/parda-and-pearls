"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, WhatsAppIcon } from "./Icons";
import { useStore } from "@/context/StoreContext";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/catalog";

const NAV_LINKS = [
  { href: "/collections", label: "Abayas" },
  { href: "/atelier", label: "Fabrics" },
  { href: "/journal", label: "Care" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { bagCount, openBag, openSearch } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const generalWaUrl = buildWhatsAppUrl(
    "Assalam-o-Alaikum, I would like to ask about Parda & Pearls abayas."
  );

  return (
    <>
      <div className="bg-oxblood-deep text-champagne-soft border-b border-champagne-border/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 h-8 flex items-center justify-between text-[11.5px] tracking-[0.03em]">
          <span className="truncate">Made in Pakistan · Order via WhatsApp</span>
          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-silk-ivory/85 hover:text-champagne-soft transition-colors"
          >
            <WhatsAppIcon size={12} />
            <span>{WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full bg-silk-ivory/98 backdrop-blur-sm border-b border-limestone text-ink">
        <div
          className={`mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 grid grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-4 transition-all duration-200 ${
            scrolled ? "h-[64px] md:h-[72px]" : "h-[70px] md:h-[82px]"
          }`}
        >
          {/* Left */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 -ml-2 flex items-center justify-center text-ink hover:text-oxblood transition-colors cursor-pointer"
            >
              <MenuIcon size={21} />
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-[14px] font-medium transition-colors py-1 ${
                      active ? "text-oxblood" : "text-ink-muted hover:text-oxblood"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-oxblood" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Exact HD Split Logo */}
          <Link
            href="/"
            aria-label="Parda & Pearls Home"
            className="justify-self-center flex items-center py-1"
          >
            <BrandMark variant="dark" compact={scrolled} />
          </Link>

          {/* Right */}
          <div className="flex items-center justify-end gap-1 sm:gap-5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search abayas"
              className="w-10 h-10 md:w-auto md:h-auto flex items-center justify-center gap-1.5 text-ink hover:text-oxblood transition-colors cursor-pointer text-[14px] font-medium"
            >
              <SearchIcon size={17} />
              <span className="hidden md:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Order bag with ${bagCount} items`}
              className="h-10 md:h-auto px-1 flex items-center gap-1.5 text-ink hover:text-oxblood transition-colors cursor-pointer text-[14px] font-medium"
            >
              <BagIcon size={17} />
              <span className="tabular-nums text-[13px] md:text-[14px]">
                <span className="hidden sm:inline">Bag </span>({bagCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-oxblood-deep/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[min(84vw,320px)] h-full bg-silk-ivory border-r border-limestone flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-limestone">
                <BrandMark variant="dark" size="drawer" compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 -mr-2 flex items-center justify-center text-ink hover:text-oxblood cursor-pointer"
                >
                  <CloseIcon size={20} />
                </button>
              </div>

              <nav className="mt-4 flex flex-col">
                {[
                  { href: "/", label: "Home" },
                  { href: "/collections", label: "All Abayas" },
                  { href: "/collections?category=Open+Abayas", label: "Open Abayas" },
                  { href: "/collections?category=Bisht", label: "Bisht" },
                  { href: "/collections?category=Kimono", label: "Kimono" },
                  { href: "/atelier", label: "Fabrics" },
                  { href: "/journal", label: "Care & Notes" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-3.5 border-b border-limestone/75 font-display text-[1.25rem] font-medium text-ink hover:text-oxblood"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full h-11 bg-oxblood text-silk-ivory text-[13px] font-semibold tracking-[0.05em] uppercase flex items-center justify-center gap-2"
              >
                <WhatsAppIcon size={15} />
                Order on WhatsApp
              </a>
            </div>

            <p className="pt-4 border-t border-limestone text-[13px] text-ink-muted">
              Parda &amp; Pearls · Pakistan
            </p>
          </div>
        </div>
      )}
    </>
  );
}
