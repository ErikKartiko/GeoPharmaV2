"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { MAP_CENTER } from "@/data/locations";
import { formatCoord } from "@/lib/game-engine";
import { MapSkeleton } from "@/components/map/MapSkeleton";

const InteractiveMap = dynamic(
  () => import("@/components/map/InteractiveMap"),
  { ssr: false, loading: () => <MapSkeleton /> },
);

export default function MapPage() {
  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-cap text-[0.6rem] text-stamp">Bagian 02 · Eksplorasi</p>
          <h1 className="mt-1.5 font-display text-2xl font-800 tracking-tight text-ink sm:text-3xl">
            Peta Eksplorasi
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mute">
            Lima titik simulasi pendidikan di sekitar Jember. Pilih penanda untuk membaca konteks
            lokasi, lalu mulai misi. Koordinat bersifat perkiraan untuk keperluan demonstrasi GIS.
          </p>
        </div>
        <div className="shrink-0 rounded-md border border-rule bg-white px-3.5 py-2.5">
          <p className="label-cap text-[0.55rem] text-mute">Pusat tampilan</p>
          <p className="mt-1 font-mono text-[0.78rem] tnum text-ink">
            {formatCoord(MAP_CENTER)}
          </p>
        </div>
      </div>

      <Suspense fallback={<MapSkeleton />}>
        <InteractiveMap />
      </Suspense>

      <p className="mt-3 max-w-3xl text-[0.76rem] leading-relaxed text-mute">
        Seluruh penanda pada peta ini adalah <strong className="font-600 text-ink">simulasi
        pendidikan fiktif</strong> dan bukan apotek, puskesmas, sekolah, rumah, maupun fasilitas
        kesehatan nyata. Basemap disediakan oleh OpenStreetMap.
      </p>
    </div>
  );
}
