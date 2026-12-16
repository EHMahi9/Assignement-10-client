import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { HarvestAssistant } from "@/components/HarvestAssistant";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "KrishiHaat — Farm-to-Home Harvest Pre-Order Platform",
  description:
    "Pre-order seasonal mangoes, aromatic rice, honey, and fresh produce directly from verified Bangladeshi farmer groups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} font-sans antialiased bg-stone-50 text-slate-900`}>
        {children}
        <HarvestAssistant />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
