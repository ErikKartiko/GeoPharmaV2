"use client";

import Link from "next/link";
import {
  Award,
  CheckCircle2,
  CircleDashed,
  Compass,
  MapPinned,
  Trophy,
} from "lucide-react";
import { MISSIONS } from "@/data/missions";
import { LOCATIONS } from "@/data/locations";
import { useGame } from "@/lib/game-context";
import { levelInfoForXp, scorePercent, totalPossibleXp } from "@/lib/scoring";
import { formatDate } from "@/lib/game-engine";
import { XPProgress } from "@/components/dashboard/XPProgress";

export default function ResultsPage() {
  const { profile, hydrated } = useGame();
  const results = hydrated ? profile.results : {};
  const rows = MISSIONS.map((m) => ({ mission: m, result: results[m.id] }));
  const done = rows.filter((r) => r.result);

  const totalCorrect = done.reduce((a, r) => a + (r.result?.correct ?? 0), 0);
  const totalQuestions = done.reduce((a, r) => a + (r.result?.total ?? 0), 0);
  const overall = totalQuestions ? scorePercent(totalCorrect, totalQuestions) : 0;
  const level = levelInfoForXp(hydrated ? profile.xp : 0);

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      <div>
        <p className="label-cap text-[0.6rem] text-stamp">Bagian 04 · Rekap</p>
        <h1 className="mt-1.5 font-display text-2xl font-800 tracking-tight text-ink sm:text-3xl">
          Hasil Permainan
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mute">
          Rekapitulasi seluruh misi, skor, dan pengalaman yang tercatat pada penyimpanan peramban
          perangkat ini.
        </p>
      </div>

      {done.length === 0 ? (
        <div className="mt-5 flex flex-col items-center gap-4 rounded-lg border border-dashed border-rule bg-paper-2/50 px-6 py-14 text-center">
          <Trophy size={26} className="text-mute" />
          <div>
            <p className="font-display text-lg font-700 text-ink">Belum ada hasil yang tercatat</p>
            <p className="mx-auto mt-2 max-w-md text-[0.86rem] leading-relaxed text-mute">
              Selesaikan misi pertama di peta eksplorasi untuk mengisi lembar hasil ini.
            </p>
          </div>
          <Link
            href="/map"
            className="flex items-center gap-2 rounded-md bg-stamp px-5 py-3 text-sm font-700 text-white transition hover:brightness-105"
          >
            <Compass size={16} /> Mulai Eksplorasi
          </Link>
        </div>
      ) : (
        <>
          <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Total XP", value: `${hydrated ? profile.xp : 0}`, sub: `dari ${totalPossibleXp()}` },
              { label: "Level", value: `${level.level}`, sub: level.label.split("—")[1]?.trim() ?? "" },
              { label: "Misi selesai", value: `${done.length}`, sub: "dari 5 misi" },
              { label: "Skor keseluruhan", value: `${overall}%`, sub: `${totalCorrect} benar` },
            ].map((s) => (
              <div key={s.label} className="card-sheet px-4 py-3.5">
                <p className="label-cap text-[0.55rem] text-mute">{s.label}</p>
                <p className="mt-1.5 font-display text-3xl font-800 leading-none tnum text-ink">
                  {s.value}
                </p>
                <p className="mt-1.5 truncate text-[0.72rem] text-mute">{s.sub}</p>
              </div>
            ))}
          </section>

          {/* tabel data sebagai elemen utama */}
          <section className="card-sheet mt-4 overflow-hidden">
            <div className="flex items-center gap-2 bg-ink px-4 py-2.5 text-paper">
              <span className="label-cap text-[0.55rem] text-sea-light">Lembar hasil misi</span>
              <span className="label-cap ml-auto text-[0.55rem] text-paper/70">
                {done.length} baris terisi
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule bg-paper-2">
                    {["Kode", "Misi", "Benar", "Salah", "Skor", "XP", "Waktu", "Status"].map((h) => (
                      <th
                        key={h}
                        className="label-cap px-3 py-2.5 text-[0.52rem] font-500 text-mute"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ mission, result }, i) => {
                    const loc = LOCATIONS.find((l) => l.id === mission.locationId);
                    return (
                      <tr
                        key={mission.id}
                        className={`border-b border-rule/70 last:border-0 ${
                          result ? "bg-white" : "bg-paper-2/40"
                        }`}
                      >
                        <td className="px-3 py-3 font-mono text-[0.72rem] tnum text-mute">
                          {loc?.code}
                        </td>
                        <td className="px-3 py-3">
                          <Link
                            href={`/missions/${mission.id}`}
                            className="text-[0.84rem] font-600 text-ink transition hover:text-sea"
                          >
                            {mission.title}
                          </Link>
                          <span className="label-cap block text-[0.5rem] text-mute">
                            {mission.code}
                          </span>
                        </td>
                        <td className="px-3 py-3 font-mono text-[0.78rem] tnum text-sea">
                          {result ? result.correct : "—"}
                        </td>
                        <td className="px-3 py-3 font-mono text-[0.78rem] tnum text-stamp">
                          {result ? result.incorrect : "—"}
                        </td>
                        <td className="px-3 py-3 font-mono text-[0.78rem] font-600 tnum text-ink">
                          {result ? `${result.scorePercent}%` : "—"}
                        </td>
                        <td className="px-3 py-3 font-mono text-[0.78rem] tnum text-ink">
                          {result ? (result.xpEarned > 0 ? `+${result.xpEarned}` : "0") : "—"}
                        </td>
                        <td className="px-3 py-3 font-mono text-[0.68rem] tnum text-mute">
                          {result ? formatDate(result.completedAt) : "—"}
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={`label-cap inline-flex items-center gap-1 rounded-sm px-2 py-1 text-[0.5rem] ${
                              result ? "bg-sea text-white" : "border border-rule bg-white text-mute"
                            }`}
                          >
                            {result ? <CheckCircle2 size={10} /> : <CircleDashed size={10} />}
                            {result ? "Selesai" : "Belum"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <XPProgress />
            <div className="card-sheet overflow-hidden">
              <div className="flex items-center gap-2 bg-ink px-4 py-2.5 text-paper">
                <Award size={13} className="text-sea-light" />
                <span className="label-cap text-[0.55rem] text-sea-light">
                  Catatan pengulangan
                </span>
              </div>
              <div className="px-4 py-4 text-[0.86rem] leading-[1.75] text-ink">
                <p>
                  XP hanya diberikan satu kali untuk setiap misi. Mengulang misi yang sudah selesai
                  tetap menampilkan materi dan umpan balik edukatif, namun XP yang ditambahkan
                  sebesar <span className="font-mono font-600 text-stamp">0 XP</span>.
                </p>
                <Link
                  href="/achievements"
                  className="mt-4 inline-flex items-center gap-2 rounded-md border border-rule bg-paper px-4 py-2.5 text-[0.82rem] font-600 text-ink transition hover:bg-paper-2"
                >
                  <Trophy size={15} /> Buka lencana pencapaian
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/map"
            className="mt-4 inline-flex items-center gap-2 text-[0.8rem] font-600 text-sea transition hover:text-ink"
          >
            <MapPinned size={14} /> Kembali ke peta eksplorasi
          </Link>
        </>
      )}
    </div>
  );
}
