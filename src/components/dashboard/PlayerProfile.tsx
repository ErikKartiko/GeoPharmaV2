"use client";

import Link from "next/link";
import { CalendarClock, PencilLine, UserRound } from "lucide-react";
import { useState } from "react";
import { useGame } from "@/lib/game-context";
import { levelInfoForXp } from "@/lib/scoring";
import { formatDate } from "@/lib/game-engine";

export function PlayerProfile() {
  const { profile, hydrated, setName } = useGame();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const level = levelInfoForXp(hydrated ? profile.xp : 0);
  const completed = Object.keys(profile.results).length;

  return (
    <div className="card-sheet overflow-hidden h-full">
      <div className="flex items-center gap-2 border-b border-rule bg-ink px-4 py-2.5 text-paper">
        <span className="label-cap text-[0.55rem] text-sea-light">Kartu pemain</span>
        <span className="label-cap ml-auto text-[0.55rem] text-paper/70">Profil lokal</span>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-sea font-display text-lg font-800 text-paper">
            {(hydrated ? profile.name : "P").charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            {editing ? (
              <div className="flex gap-2">
                <input
                  autoFocus
                  value={draft}
                  maxLength={40}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setName(draft);
                      setEditing(false);
                    }
                    if (e.key === "Escape") setEditing(false);
                  }}
                  className="w-full rounded-md border border-rule bg-white px-2.5 py-1.5 text-sm text-ink outline-none focus:border-sea"
                  placeholder="Nama tampilan"
                />
                <button
                  onClick={() => {
                    setName(draft);
                    setEditing(false);
                  }}
                  className="shrink-0 rounded-md bg-ink px-3 text-sm font-600 text-paper"
                >
                  Simpan
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <h2 className="truncate font-display text-lg font-800 leading-tight text-ink">
                  {hydrated ? profile.name : "Memuat…"}
                </h2>
                <button
                  onClick={() => {
                    setDraft(profile.name);
                    setEditing(true);
                  }}
                  aria-label="Ubah nama tampilan"
                  className="rounded p-1 text-mute transition hover:bg-paper-2 hover:text-ink"
                >
                  <PencilLine size={13} />
                </button>
              </div>
            )}
            <p className="label-cap mt-1 text-[0.55rem] text-sea">{level.label}</p>
          </div>
        </div>

        <dl className="mt-4 divide-y divide-rule border-y border-rule">
          <div className="flex items-center gap-2.5 py-2.5">
            <UserRound size={14} className="text-mute" />
            <dt className="text-[0.8rem] text-mute">Nama tampilan</dt>
            <dd className="ml-auto truncate font-mono text-[0.78rem] font-600 text-ink">
              {hydrated ? profile.name : "—"}
            </dd>
          </div>
          <div className="flex items-center gap-2.5 py-2.5">
            <CalendarClock size={14} className="text-mute" />
            <dt className="text-[0.8rem] text-mute">Terakhir bermain</dt>
            <dd className="ml-auto font-mono text-[0.72rem] tnum text-ink">
              {hydrated && profile.lastPlayed ? formatDate(profile.lastPlayed) : "Belum ada"}
            </dd>
          </div>
          <div className="flex items-center gap-2.5 py-2.5">
            <UserRound size={14} className="text-mute" />
            <dt className="text-[0.8rem] text-mute">Misi selesai</dt>
            <dd className="ml-auto font-mono text-[0.78rem] font-600 tnum text-ink">
              {hydrated ? completed : 0}/5
            </dd>
          </div>
        </dl>

        <Link
          href="/achievements"
          className="mt-4 flex items-center justify-center gap-2 rounded-md border border-rule bg-paper px-4 py-2.5 text-[0.82rem] font-600 text-ink transition hover:bg-paper-2"
        >
          Lihat pencapaian
        </Link>
      </div>
    </div>
  );
}
