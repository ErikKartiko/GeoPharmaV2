"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { formatCoord } from "@/lib/game-engine";
import type { EduLocation, MissionResult } from "@/types";

interface LocationPopupProps {
  location: EduLocation;
  result?: MissionResult;
}

export function LocationPopup({ location, result }: LocationPopupProps) {
  const completed = Boolean(result);

  return (
    <div className="bg-[#fffefb]">
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ background: "rgba(11,37,69,0.05)" }}
      >
        <MapPin size={13} className="text-ink" />
        <span className="label-cap text-[0.58rem] text-ink">{location.code}</span>
        <span className="h-3 w-px bg-rule" />
        <span className="label-cap text-[0.58rem] text-mute">Titik simulasi</span>
        <span
          className="label-cap ml-auto rounded-sm px-1.5 py-0.5 text-[0.55rem] text-white"
          style={{ background: completed ? "#0F766E" : "#E86A33" }}
        >
          {completed ? "Selesai" : "Belum"}
        </span>
      </div>

      <div className="px-4 py-3">
        <h3 className="font-display text-[0.98rem] font-700 leading-snug text-ink">
          {location.name}
        </h3>
        <p className="label-cap mt-1 text-[0.58rem] text-sea">{location.categoryLabel}</p>
        <p className="mt-2 text-[0.8rem] leading-relaxed text-mute">{location.description}</p>

        <p className="mt-2.5 font-mono text-[0.66rem] tnum text-mute">
          {formatCoord(location.coordinates)}
        </p>

        <Link
          href={`/missions/${location.missionId}`}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-ink px-3 py-2.5 text-[0.82rem] font-600 text-paper transition hover:bg-ink-mid"
        >
          {completed ? "Tinjau Misi" : "Mulai Misi"}
          <ArrowRight size={14} />
        </Link>
        <p className="mt-2 text-center text-[0.66rem] text-mute">
          {completed
            ? `Skor terakhir: ${result?.correct}/${result?.total} · ${result?.scorePercent}%`
            : "3 soal · maksimum 50 XP"}
        </p>
      </div>
    </div>
  );
}
