"use client";

import Link from "next/link";
import { Compass, Lock } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useGame } from "@/lib/game-context";
import { AchievementList } from "@/components/gamification/AchievementList";

export default function AchievementsPage() {
  const { profile, hydrated } = useGame();
  const unlocked = hydrated ? profile.achievements : [];
  const pct = Math.round((unlocked.length / ACHIEVEMENTS.length) * 100);

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="label-cap text-[0.6rem] text-stamp">Bagian 05 · Gamifikasi</p>
          <h1 className="mt-1.5 font-display text-2xl font-800 tracking-tight text-ink sm:text-3xl">
            Pencapaian
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mute">
            Lencana terbuka secara otomatis setelah syaratnya terpenuhi. Status tersimpan pada
            penyimpanan peramban dan bertahan setelah halaman dimuat ulang.
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="card-sheet px-4 py-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="label-cap text-[0.55rem] text-mute">Lencana terbuka</p>
                <p className="font-display text-4xl font-800 leading-none tnum text-ink">
                  {unlocked.length}
                  <span className="text-xl text-mute">/{ACHIEVEMENTS.length}</span>
                </p>
              </div>
              <span className="font-mono text-lg font-600 tnum text-stamp">{pct}%</span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full border border-rule bg-paper-2">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sea to-sea-light transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <AchievementList />
      </div>

      {unlocked.length < ACHIEVEMENTS.length && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-rule bg-paper-2/50 px-5 py-4">
          <Lock size={16} className="text-mute" />
          <p className="flex-1 text-[0.85rem] leading-relaxed text-mute">
            <span className="font-600 text-ink">
              {ACHIEVEMENTS.length - unlocked.length} lencana masih terkunci.
            </span>{" "}
            Selesaikan misi yang tersisa untuk membuka semuanya.
          </p>
          <Link
            href="/map"
            className="flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-[0.82rem] font-600 text-paper transition hover:bg-ink-mid"
          >
            <Compass size={15} /> Buka peta
          </Link>
        </div>
      )}
    </div>
  );
}
