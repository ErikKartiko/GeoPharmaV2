"use client";

import { Award, Check, Flame, Lock, Pill, ShieldCheck } from "lucide-react";
import type { Achievement } from "@/types";

const ICONS: Record<string, typeof Award> = {
  compass: Award,
  shield: ShieldCheck,
  pill: Pill,
  flame: Flame,
  award: Award,
};

interface AchievementCardProps {
  achievement: Achievement;
  unlocked: boolean;
  compact?: boolean;
  unlockedAt?: string;
}

export function AchievementCard({
  achievement,
  unlocked,
  compact = false,
}: AchievementCardProps) {
  const Icon = ICONS[achievement.icon] ?? Award;

  return (
    <div
      className={`card-sheet relative flex h-full flex-col transition-all duration-200 ${
        unlocked
          ? "border-ink/25 bg-white hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(11,37,69,0.10)]"
          : "border-dashed bg-paper-2/60"
      }`}
    >
      <div
        className={`flex items-center gap-2 border-b px-3.5 py-2 ${
          unlocked ? "border-rule bg-ink text-paper" : "border-rule bg-paper-2 text-mute"
        }`}
      >
        <span className="label-cap text-[0.55rem]">Lencana</span>
        <span className="label-cap ml-auto text-[0.55rem] opacity-80">
          {unlocked ? "Terbuka" : "Terkunci"}
        </span>
      </div>

      <div className={`flex flex-1 flex-col px-4 py-4 ${unlocked ? "" : "opacity-60"}`}>
        <span
          className={`grid h-11 w-11 place-items-center rounded-md ${
            unlocked ? "bg-stamp text-white" : "border border-rule bg-paper text-mute"
          }`}
        >
          {unlocked ? <Icon size={20} /> : <Lock size={17} />}
        </span>

        <h3
          className={`mt-3 font-display font-700 leading-snug ${
            compact ? "text-sm" : "text-[0.98rem]"
          } text-ink`}
        >
          {achievement.name}
        </h3>
        <p className="mt-1.5 flex-1 text-[0.78rem] leading-relaxed text-mute">
          {achievement.description}
        </p>

        {unlocked && (
          <p className="mt-3 flex items-center gap-1.5 border-t border-rule pt-2.5 font-mono text-[0.66rem] text-sea">
            <Check size={12} /> Tercatat di lembar kerja
          </p>
        )}
      </div>
    </div>
  );
}
