"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type Lang = "en" | "bn";

const STORAGE_KEY = "krishihaat_lang";
const listeners = new Set<() => void>();

function getSnapshot(): Lang {
  if (typeof window === "undefined") return "en";
  return localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const DICT = {
  en: {
    navHome: "Home",
    navBatches: "Harvest Batches",
    navAbout: "About",
    navLogin: "Login",
    navRegister: "Register",
    heroBadge: "Zero Middlemen • Verified Bangladeshi Farms",
    heroTitle: "Pre-order This Season's Harvest, Straight From the Farmer",
    heroSub:
      "Reserve traceable Rajshahi mangoes, Dinajpur lychees, aromatic Chinigura rice, and Sundarbans honey before harvest day—at a fair price for both grower and buyer.",
    browseBtn: "Browse Harvests",
    sellBtn: "Sell Your Harvest",
    catHeading: "Shop By Harvest Category",
    catSub: "Direct farm-to-kitchen staples from verified Bangladeshi growers.",
    trustPure: "100% Natural & Preservative-Free",
    trustDirect: "Direct From Origin Districts",
    trustSecure: "SSLCommerz Verified Checkout",
    trustDispatch: "Fresh Chilled Farm Dispatch",
    openHeading: "Open Harvest Batches",
    openSub: "Latest upcoming harvests ready for direct pre-order.",
    viewAll: "View all batches",
    howHeading: "How KrishiHaat Works",
    howSub: "Four transparent steps from the orchard to your kitchen.",
    whyHeading: "Why Buy Direct From Verified Farmers?",
    whySub:
      "Traditional supply chains pass seasonal produce through multiple middlemen, delaying delivery and raising prices. KrishiHaat lets you trace every kilogram back to an admin-verified cooperative.",
    aboutBadge: "About KrishiHaat",
    aboutTitle: "Connecting Bangladeshi Farmers Directly With City Kitchens",
    footerTagline:
      "Farm-to-Home Harvest Pre-Order Platform connecting verified Bangladeshi farmer groups directly with city buyers.",
    loadingText: "Loading fresh harvests...",
  },
  bn: {
    navHome: "হোম",
    navBatches: "ফসলের ব্যাচ",
    navAbout: "আমাদের সম্পর্কে",
    navLogin: "লগইন",
    navRegister: "রেজিস্টার",
    heroBadge: "মধ্যস্বত্বভোগী ছাড়াই • যাচাইকৃত বাংলাদেশি খামার",
    heroTitle: "এই মৌসুমের তাজা ফসল প্রি-অর্ডার করুন সরাসরি কৃষকের কাছ থেকে",
    heroSub:
      "রাজশাহীর আম, দিনাজপুরের লিচু, সুগন্ধি চিনিগুঁড়া চাল ও সুন্দরবনের মধু ফসল কাটার আগেই ন্যায্য মূল্যে বুকিং দিন।",
    browseBtn: "ফসল দেখুন",
    sellBtn: "ফসল বিক্রি করুন",
    catHeading: "ক্যাটাগরি অনুযায়ী খাঁটি ফসল",
    catSub: "যাচাইকৃত বাংলাদেশি কৃষকের বাগান ও খামার থেকে সরাসরি আপনার ঘরে।",
    trustPure: "শতভাগ খাঁটি ও ভেজালমুক্ত",
    trustDirect: "সরাসরি উৎপত্তি জেলা থেকে সংগ্রহ",
    trustSecure: "নিরাপদ এসএসএল-কমার্স পেমেন্ট",
    trustDispatch: "তাজা অবস্থায় দ্রুত ডেলিভারি",
    openHeading: "চলমান হার্ভেস্ট ব্যাচসমূহ",
    openSub: "সরাসরি প্রি-অর্ডারের জন্য সর্বশেষ উন্মুক্ত ফসলের ব্যাচ।",
    viewAll: "সব ব্যাচ দেখুন",
    howHeading: "কৃষিহাট যেভাবে কাজ করে",
    howSub: "বাগান থেকে আপনার রান্নাঘর পর্যন্ত চারটি সহজ ধাপ।",
    whyHeading: "কেন সরাসরি কৃষকের কাছ থেকে কিনবেন?",
    whySub:
      "প্রচলিত বাজারে একাধিক মধ্যস্বত্বভোগীর কারণে দাম বাড়ে ও মান নষ্ট হয়। কৃষিহাটে প্রতিটি কেজি সরাসরি যাচাইকৃত কৃষক দল থেকে আসে।",
    aboutBadge: "কৃষিহাট সম্পর্কে",
    aboutTitle: "বাংলাদেশের কৃষকদের সাথে শহরের ক্রেতাদের সরাসরি সংযোগ",
    footerTagline:
      "ফার্ম-টু-হোম হার্ভেস্ট প্রি-অর্ডার প্ল্যাটফর্ম — যাচাইকৃত বাংলাদেশি কৃষক সমবায়ের সাথে সরাসরি ক্রেতাদের সেতুবন্ধন।",
    loadingText: "তাজা ফসলের তথ্য লোড হচ্ছে...",
  },
} as const;

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (typeof DICT)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleLang() {
    const next: Lang = lang === "en" ? "bn" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    listeners.forEach((cb) => cb());
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: DICT[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
