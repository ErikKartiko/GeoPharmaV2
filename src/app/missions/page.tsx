"use client";

import Link from "next/link";
import { Compass, MapPinned } from "lucide-react";
import { MISSIONS } from "@/data/missions";
import { useGame } from "@/lib/game-context";
import { MissionCard } from "@/components/missions/MissionCard";
import { scorePercent } from "@/lib/scoring";

export default function MissionsPage() {
  const { profile, hydrated } = useGame();
  const results = hydrated ? profile.results : {};
  const completed = Object.keys(results).length;
  const scores = Object.values(results);
  const avg = scores.length
    ? scorePercent(
        scores.reduce((a, r) => a + r.correct, 0),
        scores.reduce((a, r) => a + r.total, 0),
      )
    : 0;

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="label-cap text-[0.6rem] text-stamp">Bagian 03 · Misi</p>
          <h1 className="mt-1.5 font-display text-2xl font-800 tracking-tight text-ink sm:text-3xl">
            Daftar Misi Edukatif
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mute">
            Lima misi kontekstual yang menghubungkan konteks geografis dengan situasi farmasi
            nyata. Setiap misi berisi satu skenario dan tiga soal pilihan ganda dengan umpan balik
            edukatif.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-md border border-rule bg-white px-4 py-2.5">
            <p className="label-cap text-[0.52rem] text-mute">Selesai</p>
            <p className="font-mono text-lg font-600 tnum text-ink">{completed}/5</p>
          </div>
          <div className="rounded-md border border-rule bg-white px-4 py-2.5">
            <p className="label-cap text-[0.52rem] text-mute">Rata-rata</p>
            <p className="font-mono text-lg font-600 tnum text-sea">{avg}%</p>
          </div>
          <Link
            href="/map"
            className="flex items-center gap-2 rounded-md bg-ink px-4 py-3 text-[0.82rem] font-600 text-paper transition hover:bg-ink-mid"
          >
            <MapPinned size={15} /> Peta
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MISSIONS.map((m) => (
          <MissionCard key={m.id} mission={m} result={results[m.id]} />
        ))}

        <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-rule bg-paper-2/50 px-5 py-7 text-center">
          <Compass size={22} className="text-mute" />
          <p className="text-[0.84rem] leading-relaxed text-mute">
            Semua titik sudah terpetakan. Selesaikan seluruh misi untuk membuka lencana
            <span className="font-600 text-ink"> GeoPharma Master</span>.
          </p>
          <Link
            href="/achievements"
            className="label-cap text-[0.55rem] text-sea transition hover:text-ink"
          >
            Lihat pencapaian
          </Link>
        </div>
      </div>
    </div>
  );
}
