import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { HarvestAssistant } from "@/components/HarvestAssistant";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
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

const themeInitScript = `(function(){try{var t=localStorage.getItem("krishihaat_theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${plusJakarta.variable} font-sans antialiased bg-stone-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100`}
      >
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <HarvestAssistant />
            <Toaster richColors position="top-right" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
