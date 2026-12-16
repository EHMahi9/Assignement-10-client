"use client";

import { motion } from "framer-motion";
import { Sprout } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Loading() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 dark:bg-slate-950">
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 4, -4, 0] }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg"
      >
        <Sprout className="h-8 w-8" />
      </motion.div>
      <p className="mt-4 text-sm font-semibold text-emerald-900 dark:text-emerald-400">
        {t.loadingText}
      </p>
      <div className="mt-3 h-1.5 w-36 overflow-hidden rounded-full bg-emerald-100 dark:bg-slate-800">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
          className="h-full w-1/2 rounded-full bg-emerald-600"
        />
      </div>
    </div>
  );
}
