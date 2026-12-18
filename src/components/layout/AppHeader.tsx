"use client";

import Link from "next/link";
import { Menu, RotateCcw, Sparkles } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { levelInfoForXp, levelProgress } from "@/lib/scoring";
import { useGame } from "@/lib/game-context";

interface AppHeaderProps {
  onMenuClick: () => void;
  onResetClick: () => void;
}

export function AppHeader({ onMenuClick, onResetClick }: AppHeaderProps) {
  const { profile, hydrated } = useGame();
  const level = levelInfoForXp(profile.xp);
  const progress = levelProgress(profile.xp);

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/92 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          onClick={onMenuClick}
          aria-label="Buka menu navigasi"
          className="rounded-md border border-rule bg-white px-2.5 py-2 text-ink transition hover:bg-paper-2 lg:hidden"
        >
          <Menu size={18} />
        </button>

        <Link href="/dashboard" className="flex items-center gap-2.5 lg:hidden">
          <span className="text-ink">
            <Logo size={24} />
          </span>
          <span className="font-display text-sm font-800 tracking-tight text-ink">
            GeoPharma Quest
          </span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          <span className="label-cap text-[0.62rem] text-mute">Lembar kerja lapangan</span>
          <span className="h-3 w-px bg-rule" />
          <span className="label-cap text-[0.62rem] text-ink">Jember · Jawa Timur</span>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2.5 rounded-md border border-rule bg-white px-3 py-1.5 sm:flex">
            <span className="label-cap text-[0.6rem] text-mute">XP</span>
            <span className="font-mono text-sm font-600 tnum text-ink">
              {hydrated ? profile.xp : 0}
            </span>
            <span className="h-4 w-px bg-rule" />
            <span className="label-cap text-[0.6rem] text-mute">Lv</span>
            <span className="font-mono text-sm font-600 tnum text-stamp">
              {hydrated ? level.level : 1}
            </span>
            <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-paper-3 md:block">
              <span
                className="block h-full bg-sea transition-[width] duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </span>
          </div>

          <Link
            href="/achievements"
            title="Pencapaian"
            className="relative hidden rounded-md border border-rule bg-white p-2 text-ink transition hover:bg-paper-2 sm:block"
          >
            <Sparkles size={16} className="text-stamp" />
          </Link>

          <button
            onClick={onResetClick}
            title="Reset progres"
            aria-label="Reset progres permainan"
            className="rounded-md border border-rule bg-white p-2 text-mute transition hover:border-stamp hover:text-stamp"
          >
            <RotateCcw size={16} />
          </button>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-paper transition hover:bg-ink-mid"
          >
            <span className="grid h-6 w-6 place-items-center rounded-sm bg-sea-light font-display text-[0.7rem] font-700 text-ink-deep">
              {(hydrated ? profile.name : "P").charAt(0).toUpperCase()}
            </span>
            <span className="hidden max-w-[9rem] truncate text-sm font-600 sm:block">
              {hydrated ? profile.name : "Memuat…"}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
