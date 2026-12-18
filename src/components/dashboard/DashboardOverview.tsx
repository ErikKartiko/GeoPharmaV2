"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Compass,
  MapPinned,
  ScrollText,
  Target,
} from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { MISSIONS } from "@/data/missions";
import { LOCATIONS } from "@/data/locations";
import { useGame } from "@/lib/game-context";
import { levelInfoForXp, scorePercent } from "@/lib/scoring";
import { formatDate } from "@/lib/game-engine";
import { PlayerProfile } from "./PlayerProfile";
import { XPProgress } from "./XPProgress";
import { AchievementCard } from "@/components/gamification/AchievementCard";

export function DashboardOverview() {
  const { profile, hydrated } = useGame();
  const results = hydrated ? profile.results : {};
  const completed = Object.keys(results).length;
  const level = levelInfoForXp(hydrated ? profile.xp : 0);
  const pct = Math.round((completed / MISSIONS.length) * 100);

  const scores = Object.values(results);
  const avg = scores.length
    ? scorePercent(
        scores.reduce((a, r) => a + r.correct, 0),
        scores.reduce((a, r) => a + r.total, 0),
      )
    : 0;

  const activity = Object.values(results)
    .sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1))
    .slice(0, 4);

  const unlockedIds = hydrated ? profile.achievements : [];

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      {/* HERO — grid asimetris 7/5 */}
      <section className="relative overflow-hidden rounded-lg border border-ink/30 bg-ink text-paper">
        <img
          src="/images/paper-contour.jpg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-screen"
        />
        <div className="rule-grid-dark pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label-cap rounded-sm bg-stamp px-2 py-1 text-[0.55rem] text-white">
                Bagian 01 · Dashboard
              </span>
              <span className="label-cap rounded-sm border border-paper/25 px-2 py-1 text-[0.55rem] text-paper/75">
                {hydrated ? level.label : "Memuat profil"}
              </span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-800 leading-[1.1] tracking-tight sm:text-3xl lg:text-4xl">
              Selamat datang,
              <br />
              <span className="text-sea-light">{hydrated ? profile.name : "Penjelajah"}</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/70">
              Jelajahi lima titik simulasi di sekitar Jember, hadapi situasi farmasi kontekstual,
              ambil keputusan, dan terima umpan balik edukatif setelah setiap jawaban.
            </p>

            {/* angka XP raksasa yang menembus garis grid */}
            <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-3 border-t border-paper/15 pt-5">
              <div>
                <p className="label-cap text-[0.55rem] text-paper/55">Total XP</p>
                <p className="font-display text-[clamp(3.25rem,10vw,5.5rem)] font-800 leading-[0.85] tracking-[-0.03em] text-paper tnum">
                  {hydrated ? profile.xp : 0}
                </p>
              </div>
              <div className="pb-2">
                <p className="label-cap text-[0.55rem] text-paper/55">Misi selesai</p>
                <p className="font-mono text-2xl font-600 leading-none tnum text-sea-light">
                  {completed}<span className="text-paper/45">/{MISSIONS.length}</span>
                </p>
              </div>
              <div className="pb-2">
                <p className="label-cap text-[0.55rem] text-paper/55">Lencana</p>
                <p className="font-mono text-2xl font-600 leading-none tnum text-stamp">
                  {unlockedIds.length}<span className="text-paper/45">/{ACHIEVEMENTS.length}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/map"
                className="group flex items-center gap-2.5 rounded-md bg-stamp px-5 py-3.5 text-sm font-700 text-white shadow-[0_10px_26px_rgba(232,106,51,0.30)] transition hover:brightness-105"
              >
                <Compass size={17} />
                Mulai Eksplorasi
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/missions"
                className="flex items-center gap-2.5 rounded-md border border-paper/30 px-5 py-3.5 text-sm font-600 text-paper transition hover:bg-paper/10"
              >
                <ScrollText size={16} />
                Daftar Misi
              </Link>
            </div>
          </div>

          {/* lembar progres */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-paper/20 bg-ink-deep/70 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="label-cap text-[0.55rem] text-sea-light">Lembar progres</span>
                <span className="font-mono text-[0.78rem] font-600 tnum text-paper">{pct}%</span>
              </div>

              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-paper/15">
                <div
                  className="h-full rounded-full bg-sea-light transition-[width] duration-700 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <ul className="mt-4 space-y-2">
                {MISSIONS.map((m, i) => {
                  const done = Boolean(results[m.id]);
                  const loc = LOCATIONS.find((l) => l.id === m.locationId);
                  return (
                    <li key={m.id}>
                      <Link
                        href={`/missions/${m.id}`}
                        className="flex items-center gap-3 rounded-md border border-transparent px-2 py-2 transition hover:border-paper/20 hover:bg-paper/8"
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-sm ${
                            done ? "bg-sea text-white" : "bg-paper/10 text-paper/60"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 size={14} />
                          ) : (
                            <CircleDashed size={14} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.82rem] font-600 text-paper">
                            {m.title}
                          </span>
                          <span className="label-cap block truncate text-[0.52rem] text-paper/50">
                            {loc?.code} · {m.categoryLabel}
                          </span>
                        </span>
                        <span className="font-mono text-[0.7rem] tnum text-paper/70">
                          {done ? `${results[m.id].scorePercent}%` : "—"}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* strip statistik */}
      <section className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Misi selesai", value: `${completed}`, sub: `dari ${MISSIONS.length} misi` },
          { label: "Misi tersedia", value: `${MISSIONS.length - completed}`, sub: "siap dimainkan" },
          { label: "Rata-rata skor", value: `${avg}%`, sub: "seluruh misi" },
          { label: "Level pemain", value: `${level.level}`, sub: `${hydrated ? profile.xp : 0} XP` },
        ].map((s) => (
          <div key={s.label} className="card-sheet px-4 py-3.5">
            <p className="label-cap text-[0.55rem] text-mute">{s.label}</p>
            <p className="mt-1.5 font-display text-3xl font-800 leading-none tnum text-ink">
              {s.value}
            </p>
            <p className="mt-1.5 text-[0.72rem] text-mute">{s.sub}</p>
          </div>
        ))}
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <XPProgress />
        </div>
        <div className="lg:col-span-5">
          <PlayerProfile />
        </div>
      </div>

      {/* aktivitas belajar terakhir */}
      <section className="mt-4">
        <div className="mb-3 flex items-center gap-3">
          <h2 className="font-display text-lg font-800 tracking-tight text-ink">
            Aktivitas belajar terakhir
          </h2>
          <span className="h-px flex-1 bg-rule" />
          <Link href="/results" className="label-cap text-[0.55rem] text-sea hover:text-ink">
            Lihat semua
          </Link>
        </div>

        {activity.length === 0 ? (
          <div className="card-sheet flex flex-col items-center gap-3 border-dashed bg-paper-2/50 px-6 py-9 text-center">
            <Target size={22} className="text-mute" />
            <div>
              <p className="font-display text-[0.95rem] font-700 text-ink">
                Belum ada misi yang diselesaikan
              </p>
              <p className="mt-1.5 max-w-md text-[0.82rem] leading-relaxed text-mute">
                Buka peta eksplorasi, pilih titik simulasi pertama, dan baca skenario sebelum
                menjawab tiga pertanyaan latihan.
              </p>
            </div>
            <Link
              href="/map"
              className="mt-1 flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-600 text-paper transition hover:bg-ink-mid"
            >
              <MapPinned size={15} /> Mulai eksplorasi
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-rule card-sheet overflow-hidden">
            {activity.map((r) => {
              const mission = MISSIONS.find((m) => m.id === r.missionId);
              const loc = LOCATIONS.find((l) => l.id === mission?.locationId);
              return (
                <li key={r.missionId}>
                  <Link
                    href={`/missions/${r.missionId}`}
                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3.5 transition hover:bg-paper-2/60"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-sea/12 text-sea">
                      <CheckCircle2 size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.86rem] font-600 text-ink">
                        {mission?.title}
                      </span>
                      <span className="label-cap block text-[0.52rem] text-mute">
                        {loc?.code} · {formatDate(r.completedAt)}
                        {r.replayed ? " · ulangan" : ""}
                      </span>
                    </span>
                    <span className="font-mono text-[0.78rem] tnum text-ink">
                      {r.correct}/{r.total}
                    </span>
                    <span className="rounded-sm bg-ink px-2 py-1 font-mono text-[0.7rem] font-600 tnum text-paper">
                      {r.xpEarned > 0 ? `+${r.xpEarned} XP` : "0 XP"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* lencana */}
      <section className="mt-6">
        <div className="mb-3 flex items-center gap-3">
          <h2 className="font-display text-lg font-800 tracking-tight text-ink">
            Lencana pencapaian
          </h2>
          <span className="h-px flex-1 bg-rule" />
          <Link
            href="/achievements"
            className="label-cap text-[0.55rem] text-sea hover:text-ink"
          >
            {unlockedIds.length}/{ACHIEVEMENTS.length} terbuka
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.slice(0, 3).map((a) => (
            <AchievementCard
              key={a.id}
              achievement={a}
              unlocked={unlockedIds.includes(a.id)}
              compact
            />
          ))}
        </div>
      </section>
    </div>
  );
}
