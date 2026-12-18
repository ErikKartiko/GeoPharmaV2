"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Timer, Zap } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import type { Mission, MissionResult } from "@/types";

interface MissionCardProps {
  mission: Mission;
  result?: MissionResult;
}

export function MissionCard({ mission, result }: MissionCardProps) {
  const loc = LOCATIONS.find((l) => l.id === mission.locationId);
  const done = Boolean(result);

  return (
    <article className="card-sheet group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_10px_26px_rgba(11,37,69,0.10)]">
      <div
        className={`flex items-center gap-2 px-4 py-2.5 ${
          done ? "bg-sea text-white" : "bg-ink text-paper"
        }`}
      >
        <span className="label-cap text-[0.55rem]">{mission.code}</span>
        <span className="h-3 w-px bg-paper/30" />
        <span className="label-cap truncate text-[0.55rem] text-paper/80">
          {loc?.code} · {mission.categoryLabel}
        </span>
        <span
          className={`label-cap ml-auto rounded-sm px-1.5 py-0.5 text-[0.5rem] ${
            done ? "bg-white text-sea" : "bg-stamp text-white"
          }`}
        >
          {done ? "Selesai" : "Tersedia"}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 py-4">
        <h3 className="font-display text-[1.02rem] font-700 leading-snug text-ink">
          {mission.title}
        </h3>
        <p className="label-cap mt-1.5 text-[0.55rem] text-mute">{loc?.name}</p>

        <p className="mt-2.5 line-clamp-3 flex-1 text-[0.82rem] leading-relaxed text-mute">
          {mission.objective}
        </p>

        <div className="mt-4 flex items-center gap-3 border-t border-rule pt-3 font-mono text-[0.68rem] tnum text-mute">
          <span className="flex items-center gap-1.5">
            <Timer size={12} /> 3 soal
          </span>
          <span className="flex items-center gap-1.5">
            <Zap size={12} className="text-stamp" /> 50 XP
          </span>
          {done && (
            <span className="flex items-center gap-1.5 text-sea">
              <CheckCircle2 size={12} /> {result?.correct}/{result?.total}
            </span>
          )}
        </div>

        <Link
          href={`/missions/${mission.id}`}
          className="mt-3 flex items-center justify-center gap-2 rounded-md border border-ink px-4 py-2.5 text-[0.84rem] font-600 text-ink transition group-hover:bg-ink group-hover:text-paper"
        >
          {done ? "Tinjau Misi" : "Buka Misi"}
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
