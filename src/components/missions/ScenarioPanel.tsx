"use client";

import { AlertCircle, BookOpen, ListChecks, Play } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { formatCoord } from "@/lib/game-engine";
import type { Mission } from "@/types";

interface ScenarioPanelProps {
  mission: Mission;
  onStart: () => void;
  alreadyCompleted: boolean;
}

export function ScenarioPanel({ mission, onStart, alreadyCompleted }: ScenarioPanelProps) {
  const loc = LOCATIONS.find((l) => l.id === mission.locationId);

  return (
    <div className="space-y-4">
      {/* konteks geografis */}
      <div className="card-sheet overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 bg-ink px-4 py-2.5 text-paper">
          <span className="label-cap text-[0.55rem] text-sea-light">Konteks geografis</span>
          <span className="label-cap ml-auto text-[0.55rem] text-paper/70">
            {loc?.code} · simulasi
          </span>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-800 leading-tight text-ink">
              {loc?.name}
            </h2>
            <p className="label-cap mt-1.5 text-[0.55rem] text-sea">{loc?.categoryLabel}</p>
            <p className="mt-3 text-[0.86rem] leading-relaxed text-mute">{loc?.description}</p>
            <p className="mt-3 font-mono text-[0.7rem] tnum text-mute">
              {loc ? formatCoord(loc.coordinates) : ""}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-md border border-rule">
            <img
              src="/images/ink-map.jpg"
              alt="Ilustrasi garis tinta kota simulasi"
              className="h-full min-h-[150px] w-full object-cover"
            />
            <span className="label-cap absolute bottom-2 left-2 rounded-sm bg-paper/90 px-1.5 py-1 text-[0.5rem] text-ink">
              Ilustrasi simulasi
            </span>
          </div>
        </div>
      </div>

      {/* skenario */}
      <div className="card-sheet overflow-hidden">
        <div className="flex items-center gap-2 border-b border-rule bg-paper-2 px-4 py-2.5">
          <AlertCircle size={14} className="text-stamp" />
          <span className="label-cap text-[0.55rem] text-ink">Skenario kontekstual</span>
        </div>
        <div className="px-4 py-4">
          <p className="text-[0.92rem] leading-[1.75] text-ink">{mission.scenario}</p>
          <div className="mt-4 rounded-md border-l-2 border-sea bg-sea/8 px-4 py-3">
            <p className="label-cap text-[0.55rem] text-sea">Tujuan misi</p>
            <p className="mt-1 text-[0.86rem] font-600 leading-relaxed text-ink">
              {mission.objective}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card-sheet px-4 py-4">
          <p className="flex items-center gap-2 label-cap text-[0.55rem] text-mute">
            <BookOpen size={13} className="text-sea" /> Tujuan pembelajaran
          </p>
          <ul className="mt-3 space-y-2.5">
            {mission.objectives.map((o, i) => (
              <li key={i} className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink">
                <span className="mt-0.5 font-mono text-[0.68rem] font-600 text-stamp tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-sheet px-4 py-4">
          <p className="flex items-center gap-2 label-cap text-[0.55rem] text-mute">
            <ListChecks size={13} className="text-sea" /> Langkah misi
          </p>
          <ol className="mt-3 space-y-2.5">
            {mission.instructions.map((s, i) => (
              <li key={i} className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink">
                <span className="mt-0.5 font-mono text-[0.68rem] font-600 text-stamp tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-ink/25 bg-white px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <p className="label-cap text-[0.55rem] text-mute">Siap memulai?</p>
          <p className="mt-1 text-[0.86rem] leading-relaxed text-ink">
            {alreadyCompleted
              ? "Misi ini sudah pernah diselesaikan. Anda tetap dapat mengulangnya untuk meninjau materi, tanpa XP tambahan."
              : "Tiga pertanyaan pilihan ganda. Umpan balik dan penjelasan tampil langsung setelah setiap jawaban."}
          </p>
        </div>
        <button
          onClick={onStart}
          className="flex items-center justify-center gap-2 rounded-md bg-stamp px-6 py-3.5 text-sm font-700 text-white transition hover:brightness-105"
        >
          <Play size={16} />
          {alreadyCompleted ? "Ulangi Misi" : "Mulai Misi"}
        </button>
      </div>
    </div>
  );
}
