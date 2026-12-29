import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionsClient } from "@/components/CollectionsClient";

export const metadata: Metadata = {
  title: "Collections — Parda & Pearls Abayas",
  description:
    "Explore our complete seasonal archive of Korean Nida, silk-crepe, and silk-organza abayas finished with hand-knotted freshwater pearls.",
};

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-24 text-[12px] tracking-[0.22em] uppercase text-ink-subtle">
          Loading collection archive...
        </div>
      }
    >
      <CollectionsClient />
    </Suspense>
  );
}
