import { MAP_CENTER } from "@/data/locations";
import { formatCoord } from "@/lib/game-engine";

/** Placeholder yang ditampilkan saat modul Leaflet dimuat (SSR dimatikan). */
export function MapSkeleton() {
  return (
    <div className="paper-grid relative flex h-[calc(100dvh-12rem)] min-h-[460px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-rule bg-paper-2">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-paper-3/70" />
      <div className="relative flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-sea border-t-transparent" />
        <p className="label-cap text-[0.62rem] text-ink">Memuat modul peta…</p>
        <p className="font-mono text-[0.68rem] tnum text-mute">{formatCoord(MAP_CENTER)}</p>
      </div>
    </div>
  );
}
