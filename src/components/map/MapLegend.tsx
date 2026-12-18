"use client";

import { CATEGORY_COLOR } from "./MapMarker";
import { LOCATIONS } from "@/data/locations";
import type { EduLocation } from "@/types";

interface MapLegendProps {
  completedCount: number;
  collapsed: boolean;
  onToggle: () => void;
  selectedId?: string | null;
  mobileHidden?: boolean;
  doneIds: string[];
  onSelect: (loc: EduLocation) => void;
}

export function MapLegend({
  completedCount,
  collapsed,
  onToggle,
  selectedId,
  mobileHidden = false,
  doneIds,
  onSelect,
}: MapLegendProps) {
  return (
    <div
      className={`absolute bottom-6 left-4 z-[500] w-[14.5rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-rule bg-[#fffefb]/96 shadow-[0_10px_30px_rgba(7,26,51,0.16)] backdrop-blur-sm ${
        mobileHidden ? "hidden lg:block" : ""
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-2 bg-ink px-3 py-2 text-left"
        aria-expanded={!collapsed}
      >
        <span className="label-cap text-[0.58rem] text-sea-light">Legenda · titik simulasi</span>
        <span className="label-cap ml-auto text-[0.58rem] text-paper/70">
          {collapsed ? "Buka" : "Tutup"}
        </span>
      </button>

      {!collapsed && (
        <div className="px-2.5 py-2.5">
          <ul className="space-y-0.5">
            {LOCATIONS.map((l) => {
              const done = doneIds.includes(l.id);
              const active = selectedId === l.id;
              return (
                <li key={l.id}>
                  <button
                    onClick={() => onSelect(l)}
                    className={`flex w-full items-center gap-2 rounded-sm px-1.5 py-1.5 text-left transition ${
                      active ? "bg-paper-3" : "hover:bg-paper-2"
                    }`}
                    title={l.name}
                  >
                    <span
                      className="grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 font-mono text-[0.42rem] font-600 text-white"
                      style={{
                        borderColor: CATEGORY_COLOR[l.category],
                        background: done ? "#0B2545" : CATEGORY_COLOR[l.category],
                      }}
                    >
                      {done ? "✓" : ""}
                    </span>
                    <span className="truncate text-[0.74rem] text-ink">{l.name}</span>
                    <span className="label-cap ml-auto text-[0.5rem] text-mute">{l.code}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-2.5 border-t border-rule px-1.5 pt-2.5">
            <div className="flex items-center gap-2">
              <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-ink font-mono text-[0.4rem] text-white">
                ✓
              </span>
              <span className="text-[0.72rem] text-ink">Misi selesai</span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 rounded-full border-2"
                style={{ borderColor: CATEGORY_COLOR.rumah }}
              />
              <span className="text-[0.72rem] text-ink">Misi belum selesai</span>
            </div>
            <p className="mt-2.5 font-mono text-[0.6rem] tnum text-mute">
              {completedCount}/5 titik · simulasi fiktif
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
