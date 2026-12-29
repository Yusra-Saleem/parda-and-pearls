import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FabricAtelierSection } from "@/components/FabricAtelierSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our Fabrics — Parda & Pearls",
  description: "Soft Korean Nida, silk-crepe, and organza chosen for comfort and clean drape.",
};

export default function AtelierPage() {
  return (
    <div className="bg-silk-ivory">
      <section className="border-b border-limestone py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3.5">
            <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-champagne">
              Our Fabrics
            </p>
            <h1 className="font-display text-[2.2rem] md:text-[3.2rem] leading-[1.08] font-semibold text-ink">
              Clean stitching. Comfort that lasts.
            </h1>
            <p className="text-[15px] leading-[1.7] text-ink-muted max-w-lg">
              We focus on fabrics that feel cool, look calm without cheap shine, and keep their
              shape through regular wear.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-limestone bg-parchment">
              <img
                src="/images/craft-fabric.jpg"
                alt="Abaya fabrics beside freshwater pearls"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FabricAtelierSection />
      <AppointmentSection />

      <section className="py-10 bg-oxblood-deep text-silk-ivory">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-[1.6rem] font-semibold">See all abayas</p>
          <Link
            href="/collections"
            className="px-6 py-3 border border-champagne-soft text-champagne-soft hover:bg-champagne-soft hover:text-oxblood-deep transition-colors text-[12.5px] font-semibold tracking-[0.06em] uppercase inline-flex items-center gap-2 w-fit"
          >
            Browse Collection
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
