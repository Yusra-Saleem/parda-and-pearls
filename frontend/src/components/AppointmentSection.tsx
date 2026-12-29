"use client";

import React from "react";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/catalog";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function AppointmentSection() {
  const waUrl = buildWhatsAppUrl(
    "Assalam-o-Alaikum, I would like to place an order or ask about an abaya from Parda & Pearls."
  );

  return (
    <section id="order" className="py-12 md:py-16 bg-parchment/75 border-t border-limestone">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Clean left editorial statement */}
          <div className="md:col-span-7 space-y-2.5">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-champagne flex items-center gap-2.5">
              <span className="inline-block w-5 h-px bg-champagne-border" />
              <span>WhatsApp Ordering</span>
            </p>
            <h2 className="font-display text-[2rem] sm:text-[2.45rem] md:text-[2.75rem] leading-[1.1] font-semibold text-ink">
              Ready to <span className="italic font-medium text-oxblood">Order?</span>
            </h2>
            <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-ink-muted max-w-md">
              Send us a quick message with the abaya name — we will share availability, fabric
              details, and delivery straight to your city.
            </p>
          </div>

          {/* Open hairline right action column (zero boxy double border) */}
          <div className="md:col-span-5 md:pl-10 md:border-l md:border-limestone flex flex-col items-start gap-4">
            <div className="text-[13px] text-ink-subtle space-y-0.5">
              <p className="font-semibold text-ink">Direct WhatsApp Line</p>
              <p className="tabular-nums text-[15px] text-oxblood font-medium">
                {WHATSAPP_DISPLAY}
              </p>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/wa w-full sm:w-auto px-7 py-3.5 bg-oxblood text-silk-ivory text-[12.5px] font-semibold tracking-[0.06em] uppercase hover:bg-oxblood-mid transition-colors inline-flex items-center justify-center gap-2.5"
            >
              <WhatsAppIcon size={15} />
              <span>Message on WhatsApp</span>
              <ArrowRightIcon
                size={14}
                className="transition-transform duration-300 group-hover/wa:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
