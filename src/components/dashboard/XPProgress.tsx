"use client";

import { levelInfoForXp, levelProgress, totalPossibleXp, xpToNextLevel } from "@/lib/scoring";
import { useGame } from "@/lib/game-context";

export function XPProgress({ dense = false }: { dense?: boolean }) {
  const { profile, hydrated } = useGame();
  const xp = hydrated ? profile.xp : 0;
  const info = levelInfoForXp(xp);
  const progress = levelProgress(xp);
  const next = xpToNextLevel(xp);

  return (
    <div className={dense ? "" : "card-sheet overflow-hidden"}>
      {!dense && (
        <div className="flex items-center gap-2 border-b border-rule bg-ink px-4 py-2.5 text-paper">
          <span className="label-cap text-[0.55rem] text-sea-light">Progres pengalaman</span>
          <span className="label-cap ml-auto text-[0.55rem] text-paper/70">
            Maks. 5 misi · 250 XP
          </span>
        </div>
      )}

      <div className={dense ? "" : "px-4 py-4"}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="label-cap text-[0.55rem] text-mute">Level saat ini</p>
            <p className="font-display text-3xl font-800 leading-none tracking-tight text-ink tnum">
              {info.level}
            </p>
            <p className="label-cap mt-1.5 text-[0.55rem] text-sea">{info.label}</p>
          </div>
          <div className="text-right">
            <p className="label-cap text-[0.55rem] text-mute">Total XP</p>
            <p className="font-mono text-2xl font-600 leading-none tnum text-stamp">{xp}</p>
            <p className="label-cap mt-1.5 text-[0.55rem] text-mute">dari {totalPossibleXp()}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <span className="label-cap text-[0.55rem] text-mute">Menuju level berikutnya</span>
            <span className="font-mono text-[0.68rem] tnum text-ink">
              {info.max === null ? "Level maksimum" : `${xp} / ${info.max + 1} XP`}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-rule bg-paper-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sea to-sea-light transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {info.max !== null && (
            <p className="mt-1.5 text-[0.72rem] text-mute">
              Kurang <span className="font-mono font-600 text-ink tnum">{next} XP</span> untuk
              mencapai level {info.level + 1}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
