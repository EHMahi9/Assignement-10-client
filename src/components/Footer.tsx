"use client";

import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-emerald-950/10 bg-emerald-950 text-emerald-50 dark:border-slate-800">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Leaf className="h-4 w-4" />
            </span>
            <span>KrishiHaat</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-emerald-200/80">
            {t.footerTagline}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://x.com/e_h_mahi"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-900 text-emerald-100 hover:bg-emerald-800"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-emerald-100/80">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/batches" className="hover:text-white">Harvest Batches</Link></li>
            <li><Link href="/about" className="hover:text-white">How It Works</Link></li>
            <li><Link href="/register" className="hover:text-white">Become an Operator</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Crop Categories</h4>
          <ul className="mt-3 space-y-2 text-sm text-emerald-100/80">
            <li><Link href="/batches?category=Fruit" className="hover:text-white">Seasonal Fruits</Link></li>
            <li><Link href="/batches?category=Honey+%26+Dairy" className="hover:text-white">Honey, Ghee &amp; Patali Gur</Link></li>
            <li><Link href="/batches?category=Spice" className="hover:text-white">Pure Spices &amp; Mustard Oil</Link></li>
            <li><Link href="/batches?category=Rice+%26+Grain" className="hover:text-white">Aromatic Rice &amp; Grain</Link></li>
            <li><Link href="/batches?category=Fish" className="hover:text-white">Fresh River Fish</Link></li>
            <li><Link href="/batches?category=Vegetable" className="hover:text-white">Fresh Vegetables</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Contact</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-emerald-100/80">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-400" />
              <span>support@krishihaat.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-400" />
              <span>+880 1700-000000</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span>Banani, Dhaka 1213, Bangladesh</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-900 py-4 text-center text-xs text-emerald-300/70">
        © {new Date().getFullYear()} KrishiHaat. Farm-to-Home Harvest Pre-Order Platform.
      </div>
    </footer>
  );
}
