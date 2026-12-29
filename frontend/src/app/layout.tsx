import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BagDrawer } from "@/components/BagDrawer";
import { SearchDialog } from "@/components/SearchDialog";
import { QuickViewDialog } from "@/components/QuickViewDialog";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parda & Pearls — Modern Modest Abayas",
  description:
    "Refined abayas made in Pakistan from breathable silk-crepe, Korean Nida, and organza. Order directly via WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-silk-ivory text-ink font-sans antialiased">
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BagDrawer />
          <SearchDialog />
          <QuickViewDialog />
        </StoreProvider>
      </body>
    </html>
  );
}
