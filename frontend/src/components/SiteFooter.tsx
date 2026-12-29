"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import {
  BRAND_EMAIL,
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/catalog";

export function SiteFooter() {
  const waUrl = buildWhatsAppUrl(
    "Assalam-o-Alaikum, I would like to ask about Parda & Pearls abayas."
  );

  return (
    <footer className="bg-[#1D0208] text-silk-ivory border-t border-champagne-border/30 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 pt-14 md:pt-18 pb-8">
        {/* Top couture header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-champagne-border/20">
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <Link href="/" className="inline-block">
              <BrandMark variant="light" size="footer" />
            </Link>
            <p className="max-w-xs text-[14.5px] leading-[1.7] text-silk-ivory/78">
              Modest abayas crafted in Pakistan — calm fabrics, clean finishing, and quiet detail.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn mt-1 inline-flex items-center gap-2.5 border-b border-champagne-soft/70 pb-1.5 text-[12.5px] font-semibold tracking-[0.08em] uppercase text-champagne-soft hover:text-silk-ivory hover:border-silk-ivory transition-colors"
            >
              <WhatsAppIcon size={14} />
              <span>Order on WhatsApp</span>
              <ArrowRightIcon
                size={13}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </a>
          </div>

          {/* Balanced 3-column hairline index */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10 text-[14px] lg:pt-2 lg:pl-8 lg:border-l lg:border-champagne-border/15">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-champagne-soft mb-4">
                Shop
              </p>
              <ul className="space-y-2.5 text-silk-ivory/78">
                <li>
                  <Link href="/collections" className="hover:text-silk-ivory transition-colors">
                    All Abayas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections?category=Open+Abayas"
                    className="hover:text-silk-ivory transition-colors"
                  >
                    Open Abayas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections?category=Bisht"
                    className="hover:text-silk-ivory transition-colors"
                  >
                    Bisht
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections?category=Kimono"
                    className="hover:text-silk-ivory transition-colors"
                  >
                    Kimono
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-champagne-soft mb-4">
                Maison
              </p>
              <ul className="space-y-2.5 text-silk-ivory/78">
                <li>
                  <Link href="/atelier" className="hover:text-silk-ivory transition-colors">
                    Our Fabrics
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-silk-ivory transition-colors">
                    Care &amp; Notes
                  </Link>
                </li>
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-silk-ivory transition-colors"
                  >
                    WhatsApp Orders
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-champagne-soft mb-4">
                Contact
              </p>
              <div className="space-y-2.5 text-silk-ivory/78 leading-relaxed">
                <p>Pakistan</p>
                <p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-champagne-soft transition-colors tabular-nums"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </p>
                <p className="break-all">{BRAND_EMAIL}</p>
                <p>{INSTAGRAM_HANDLE}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet monumental luxury serif signature watermark */}
        <div
          aria-hidden="true"
          className="py-6 sm:py-8 border-b border-champagne-border/15 select-none text-center"
        >
          <span className="font-display italic tracking-[0.06em] text-[2.1rem] sm:text-[3.6rem] md:text-[4.8rem] lg:text-[5.8rem] leading-none text-champagne-soft/[0.11] whitespace-nowrap">
            Parda &amp; Pearls
          </span>
        </div>

        {/* Clean legal bottom line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-silk-ivory/58">
          <p>© {new Date().getFullYear()} Parda &amp; Pearls · Made in Pakistan</p>
          <p className="text-silk-ivory/48">
            Sample lookbook photography shown — final product photos coming soon.
          </p>
        </div>
      </div>
    </footer>
  );
}
