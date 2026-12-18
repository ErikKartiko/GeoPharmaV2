"use client";

import { ACHIEVEMENTS } from "@/data/achievements";
import { useGame } from "@/lib/game-context";
import { AchievementCard } from "./AchievementCard";

export function AchievementList({ compact = false }: { compact?: boolean }) {
  const { profile, hydrated } = useGame();
  const unlocked = hydrated ? profile.achievements : [];

  return (
    <div
      className={`grid gap-3 ${
        compact
          ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {ACHIEVEMENTS.map((a) => (
        <AchievementCard key={a.id} achievement={a} unlocked={unlocked.includes(a.id)} />
      ))}
    </div>
  );
}
