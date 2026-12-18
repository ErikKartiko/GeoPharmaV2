"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, MapPinned, RotateCcw, ScrollText } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { MISSIONS } from "@/data/missions";
import { formatCoord, formatDate } from "@/lib/game-engine";
import { useGame } from "@/lib/game-context";
import type { Mission, MissionResult } from "@/types";

interface MissionResultViewProps {
  mission: Mission;
  result: MissionResult;
}

function gradeLabel(pct: number) {
  if (pct >= 90) return "Sangat baik";
  if (pct >= 75) return "Baik";
  if (pct >= 60) return "Cukup";
  return "Perlu ditinjau ulang";
}

export function MissionResultView({ mission, result }: MissionResultViewProps) {
  const { profile } = useGame();
  const loc = LOCATIONS.find((l) => l.id === mission.locationId);
  const idx = MISSIONS.findIndex((m) => m.id === mission.id);
  const next = MISSIONS[idx + 1];

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-lg border border-ink/30 bg-ink text-paper">
        <img
          src="/images/paper-contour.jpg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.15] mix-blend-screen"
        />
        <div className="rule-grid-dark pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="label-cap rounded-sm bg-stamp px-2 py-1 text-[0.55rem] text-white">
              {mission.code} · Hasil
            </span>
            <h1 className="mt-4 font-display text-2xl font-800 leading-tight tracking-tight sm:text-3xl">
              {mission.title}
            </h1>
            <p className="label-cap mt-2 text-[0.55rem] text-sea-light">
              {loc?.name} · {loc?.categoryLabel}
            </p>

            {/* STEMPEL — momen utama */}
            <motion.div
              initial={{ scale: 1.18, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              transition={{ delay: 0.35, duration: 0.36, ease: [0.2, 0.9, 0.3, 1] }}
              className="mt-6 inline-block select-none"
            >
              <div className="rounded-[3px] border-[3px] border-double border-stamp px-5 py-2.5 text-stamp shadow-[0_0_0_3px_rgba(232,106,51,0.12)]">
                <p className="font-display text-lg font-800 leading-none tracking-[0.12em] sm:text-xl">
                  MISI SELESAI
                </p>
                <p className="mt-1.5 font-mono text-[0.6rem] tnum tracking-[0.16em] opacity-90">
                  {loc?.code} · {formatDate(result.completedAt)}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-paper/20 bg-ink-deep/70 p-5 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="label-cap text-[0.55rem] text-paper/55">Jawaban benar</p>
                  <p className="font-display text-4xl font-800 leading-none tnum text-sea-light">
                    {result.correct}
                  </p>
                </div>
                <div>
                  <p className="label-cap text-[0.55rem] text-paper/55">Jawaban salah</p>
                  <p className="font-display text-4xl font-800 leading-none tnum text-stamp">
                    {result.incorrect}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-paper/15 pt-4">
                <div className="flex items-end justify-between">
                  <span className="label-cap text-[0.55rem] text-paper/55">Skor akhir</span>
                  <span className="font-mono text-2xl font-600 tnum text-paper">
                    {result.scorePercent}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-paper/15">
                  <motion.div
                    className="h-full rounded-full bg-sea-light"
                    initial={{ width: 0 }}
                    animate={{ width: `${result.scorePercent}%` }}
                    transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1], delay: 0.1 }}
                  />
                </div>
                <p className="label-cap mt-2 text-[0.55rem] text-sea-light">
                  {gradeLabel(result.scorePercent)}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-paper/15 pt-4">
                <span className="label-cap text-[0.55rem] text-paper/55">
                  {result.replayed ? "XP pada sesi ini" : "XP diperoleh"}
                </span>
                <span className="font-mono text-xl font-600 tnum text-stamp">
                  {result.replayed ? "0" : `+${result.xpEarned}`} XP
                </span>
              </div>
              {result.replayed && (
                <p className="mt-2 text-[0.72rem] leading-snug text-paper/60">
                  Misi ini sudah pernah diselesaikan, sehingga tidak ada XP ganda yang diberikan.
                  Total XP Anda tetap {profile.xp}.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ringkasan belajar */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card-sheet px-4 py-4">
          <p className="label-cap text-[0.55rem] text-sea">Ringkasan pembelajaran</p>
          <p className="mt-2 text-[0.88rem] leading-[1.75] text-ink">{mission.takeaway}</p>
          <p className="mt-3 border-t border-rule pt-3 text-[0.78rem] leading-relaxed text-mute">
            Status misi:{" "}
            <span className="font-600 text-sea">
              {result.correct === result.total
                ? "Tuntas sempurna"
                : result.scorePercent >= 60
                  ? "Tuntas"
                  : "Perlu ditinjau"}
            </span>
            · {result.correct} benar dari {result.total} soal.
          </p>
        </div>

        <div className="card-sheet px-4 py-4">
          <p className="label-cap text-[0.55rem] text-stamp">Refleksi</p>
          <p className="mt-2 font-display text-[0.98rem] font-700 leading-snug text-ink">
            {mission.reflectionPrompt}
          </p>
          <p className="mt-2 text-[0.84rem] leading-relaxed text-mute">
            {mission.takeaway}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          href="/map"
          className="flex items-center justify-center gap-2 rounded-md border border-rule bg-white px-4 py-3 text-[0.85rem] font-600 text-ink transition hover:bg-paper-2"
        >
          <MapPinned size={15} /> Kembali ke Peta
        </Link>
        <Link
          href="/missions"
          className="flex items-center justify-center gap-2 rounded-md border border-rule bg-white px-4 py-3 text-[0.85rem] font-600 text-ink transition hover:bg-paper-2"
        >
          <ScrollText size={15} /> Daftar Misi
        </Link>
        {next ? (
          <Link
            href={`/missions/${next.id}`}
            className="flex items-center justify-center gap-2 rounded-md bg-stamp px-4 py-3 text-[0.85rem] font-700 text-white transition hover:brightness-105"
          >
            <ArrowRight size={15} /> Misi berikutnya
          </Link>
        ) : (
          <Link
            href="/achievements"
            className="flex items-center justify-center gap-2 rounded-md bg-stamp px-4 py-3 text-[0.85rem] font-700 text-white transition hover:brightness-105"
          >
            <Award size={15} /> Lihat pencapaian
          </Link>
        )}
      </div>

      <button
        onClick={() => window.location.reload()}
        className="flex items-center gap-2 text-[0.78rem] font-600 text-mute transition hover:text-ink"
      >
        <RotateCcw size={13} /> Mainkan lagi misi ini
      </button>
    </div>
  );
}
