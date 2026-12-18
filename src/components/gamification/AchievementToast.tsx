"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";

interface AchievementToastProps {
  ids: string[];
  onDismiss: () => void;
}

export function AchievementToast({ ids, onDismiss }: AchievementToastProps) {
  useEffect(() => {
    if (ids.length === 0) return;
    const t = setTimeout(onDismiss, 5200);
    return () => clearTimeout(t);
  }, [ids, onDismiss]);

  const items = ACHIEVEMENTS.filter((a) => ids.includes(a.id));

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2">
      <AnimatePresence>
        {items.map((a) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            className="pointer-events-auto flex items-start gap-3 rounded-lg border border-ink/20 bg-ink px-4 py-3 text-paper shadow-xl"
          >
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-stamp text-white">
              <Award size={16} />
            </span>
            <div>
              <p className="label-cap text-[0.58rem] text-sea-light">Lencana terbuka</p>
              <p className="font-display text-sm font-bold">{a.name}</p>
              <p className="mt-0.5 text-[0.75rem] leading-snug text-paper/70">{a.description}</p>
            </div>
            <button
              onClick={onDismiss}
              aria-label="Tutup notifikasi"
              className="ml-auto text-paper/50 transition hover:text-paper"
            >
              ×
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
