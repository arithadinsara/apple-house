"use client";

import { AppleLogo } from "@/components/icons/AppleLogo";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const title = siteConfig.name;

export function IntroLoader({ onDone }: { onDone: () => void }) {
  const [split, setSplit] = useState(false);

  useEffect(() => {
    const open = window.setTimeout(() => setSplit(true), 1500);
    const done = window.setTimeout(onDone, 2150);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[80]" aria-hidden="true">
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-black"
        animate={split ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
        animate={split ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
      {!split && (
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <span className="absolute inset-0 -m-6 rounded-full bg-white/25 blur-2xl" />
            <AppleLogo className="relative h-14 w-auto" />
          </motion.div>
          <p className="flex max-w-[18rem] flex-wrap justify-center text-lg font-medium tracking-tight sm:max-w-none sm:text-2xl">
            {title.split("").map((character, index) => (
              <motion.span
                key={`${character}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + index * 0.028, duration: 0.28 }}
              >
                {character === " " ? "\u00A0" : character}
              </motion.span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
