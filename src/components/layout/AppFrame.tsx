"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { ResetProgressDialog } from "@/components/ui/ResetProgressDialog";
import { AchievementToast } from "@/components/gamification/AchievementToast";
import { useGame } from "@/lib/game-context";

export function AppFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const pathname = usePathname();
  const { justUnlocked, dismissUnlocked } = useGame();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-paper">
      <AppSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-h-dvh flex-col lg:pl-[16.5rem]">
        <AppHeader
          onMenuClick={() => setMenuOpen(true)}
          onResetClick={() => setResetOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-rule px-4 py-5 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="label-cap text-[0.6rem] text-mute">
              GeoPharma Quest · Prototipe penelitian edukatif
            </p>
            <p className="max-w-xl text-[0.72rem] leading-relaxed text-mute">
              Simulasi pendidikan. Tidak menggantikan konsultasi medis atau farmasis profesional.
            </p>
          </div>
        </footer>
      </div>

      <ResetProgressDialog open={resetOpen} onClose={() => setResetOpen(false)} />
      <AchievementToast ids={justUnlocked} onDismiss={dismissUnlocked} />
    </div>
  );
}
