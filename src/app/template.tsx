"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Skip curtain on initial page load so SSR / first paint is never delayed
let hasCompletedInitialRender = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [playCurtain] = useState(() => hasCompletedInitialRender);
  const [done, setDone] = useState(() => !hasCompletedInitialRender);

  useEffect(() => {
    hasCompletedInitialRender = true;
  }, []);

  return (
    <>
      {playCurtain && !done && (
        <motion.div
          aria-hidden="true"
          initial={{ y: "100%" }}
          animate={{ y: ["100%", "0%", "0%", "-100%"] }}
          transition={{
            duration: 0.54,
            times: [0, 0.36, 0.56, 1],
            ease: [0.77, 0, 0.175, 1],
          }}
          onAnimationComplete={() => setDone(true)}
          className="pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center border-t-2 border-amber-400/80 bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-700 motion-reduce:hidden"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.85, 1.04, 1, 0.94] }}
            transition={{ duration: 0.54, times: [0, 0.32, 0.62, 1], ease: "easeInOut" }}
            className="flex flex-col items-center gap-3"
          >
            <div className="rounded-2xl border border-amber-400/50 bg-emerald-950/75 p-2.5 shadow-2xl">
              <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                <rect width="64" height="64" rx="16" fill="#047857" />
                <path
                  d="M45 19C31 19 20 27 20 40C20 41.8 20.3 43.4 20.8 45C22.4 45.5 24.2 45.8 26 45.8C38.5 45.8 46 36.2 46 21.5C46 20.6 45.6 19 45 19Z"
                  fill="#FEF3C7"
                />
                <path
                  d="M20 45C25.5 38 32 32.5 40 27"
                  stroke="#047857"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="47" cy="18" r="5" fill="#FBBF24" />
              </svg>
            </div>
            <span className="text-base font-extrabold tracking-wide text-amber-100">
              KrishiHaat
            </span>
          </motion.div>
        </motion.div>
      )}

      <motion.div
        initial={playCurtain ? { opacity: 0.35 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.22, delay: playCurtain ? 0.16 : 0, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
