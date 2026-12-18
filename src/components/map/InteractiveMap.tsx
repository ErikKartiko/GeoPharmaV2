"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl, useMap } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowRight, Locate, RefreshCw, TriangleAlert, X } from "lucide-react";
import { MAP_CENTER, MAP_ZOOM, LOCATIONS } from "@/data/locations";
import { formatCoord } from "@/lib/game-engine";
import { useGame } from "@/lib/game-context";
import { buildMarkerIcon } from "./MapMarker";
import { LocationPopup } from "./LocationPopup";
import { MapLegend } from "./MapLegend";
import type { EduLocation } from "@/types";

const OSM_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function ResetWatcher({ signal }: { signal: number }) {
  const map = useMap();
  useEffect(() => {
    if (signal === 0) return;
    map.setView(MAP_CENTER, MAP_ZOOM, { animate: true });
  }, [signal, map]);
  return null;
}

/** Pembacaan koordinat yang menempel pada sudut bawah peta (bukan alur dokumen). */
function CenterReadout() {
  const map = useMap();
  const [text, setText] = useState("");
  useEffect(() => {
    const update = () => {
      const c = map.getCenter();
      setText(`${c.lat.toFixed(4)}, ${c.lng.toFixed(4)} · z${map.getZoom()}`);
    };
    update();
    map.on("moveend", update);
    map.on("zoomend", update);
    return () => {
      map.off("moveend", update);
      map.off("zoomend", update);
    };
  }, [map]);
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-7 left-1/2 z-[500] hidden -translate-x-1/2 rounded-sm border border-rule bg-paper/92 px-2 py-1 font-mono text-[0.6rem] tracking-tight text-mute shadow-sm sm:block tnum"
    >
      {text}
    </span>
  );
}

/** Menutup popup yang terbuka ketika panel detail dibuka dari legenda. */
function SelectedSync({ signal }: { signal: number }) {
  const map = useMap();
  useEffect(() => {
    if (signal > 0) map.closePopup();
  }, [signal, map]);
  return null;
}

function TileStatus({
  onReady,
  onError,
  token,
}: {
  onReady: () => void;
  onError: () => void;
  token: number;
}) {
  const errors = useRef(0);
  return (
    <TileLayer
      key={token}
      url={OSM_URL}
      attribution={OSM_ATTRIBUTION}
      maxZoom={19}
      eventHandlers={{
        load: onReady,
        tileerror: () => {
          errors.current += 1;
          if (errors.current >= 3) onError();
        },
      }}
    />
  );
}

export function InteractiveMap() {
  const { profile, hydrated } = useGame();
  const router = useRouter();
  const [selected, setSelected] = useState<EduLocation | null>(null);
  const [mapState, setMapState] = useState<"loading" | "ready" | "error">("loading");
  const [resetSignal, setResetSignal] = useState(0);
  const [tileToken, setTileToken] = useState(0);
  const [legendCollapsed, setLegendCollapsed] = useState(false);
  const [focusSignal, setFocusSignal] = useState(0);
  const readyRef = useRef(false);

  const selectFromLegend = (loc: EduLocation) => {
    setSelected(loc);
    setFocusSignal((s) => s + 1);
  };

  useEffect(() => {
    if (mapState !== "loading" || readyRef.current) return;
    const t = setTimeout(() => {
      if (!readyRef.current) setMapState("error");
    }, 7000);
    return () => clearTimeout(t);
  }, [mapState, tileToken]);

  const completedCount = Object.keys(profile.results).length;

  const handleReady = () => {
    readyRef.current = true;
    setMapState("ready");
  };
  const handleError = () => {
    if (readyRef.current) return;
    setMapState("error");
  };
  const retry = () => {
    readyRef.current = false;
    setTileToken((t) => t + 1);
    setMapState("loading");
  };

  return (
    <div className="relative h-[calc(100dvh-12rem)] min-h-[460px] w-full overflow-hidden rounded-lg border border-rule bg-[#dfe6ea]">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        zoomControl={false}
        className="h-full w-full"
        scrollWheelZoom
      >
        <ZoomControl position="topright" />
        <TileStatus onReady={handleReady} onError={handleError} token={tileToken} />
        <ResetWatcher signal={resetSignal} />
        <SelectedSync signal={focusSignal} />
        <CenterReadout />

        {LOCATIONS.map((loc, i) => {
          const completed = Boolean(profile.results[loc.missionId]);
          return (
            <Marker
              key={loc.id}
              position={loc.coordinates}
              icon={L.divIcon(
                buildMarkerIcon({
                  index: i + 1,
                  category: loc.category,
                  completed,
                  active: selected?.id === loc.id,
                }),
              )}
              eventHandlers={{
                click: () => setSelected(null),
              }}
            >
              <Popup>
                <LocationPopup location={loc} result={profile.results[loc.missionId]} />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* strip judul + kontrol peta */}
      <div className="pointer-events-none absolute left-3 top-3 z-[760] flex flex-wrap items-center gap-2">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-rule bg-[#fffefb]/95 px-3 py-2 shadow-[0_8px_24px_rgba(7,26,51,0.14)] backdrop-blur-sm">
          <span className="label-cap text-[0.58rem] text-stamp">Peta eksplorasi</span>
          <span className="h-3 w-px bg-rule" />
          <span className="label-cap text-[0.58rem] text-ink">5 titik simulasi</span>
        </div>
        <button
          onClick={() => setResetSignal((s) => s + 1)}
          className="pointer-events-auto flex items-center gap-1.5 rounded-md border border-rule bg-[#fffefb]/95 px-2.5 py-2 text-[0.7rem] font-600 text-ink shadow-[0_8px_24px_rgba(7,26,51,0.14)] transition hover:bg-paper-2"
        >
          <Locate size={14} className="text-sea" />
          Reset tampilan
        </button>
      </div>

      {mapState === "loading" && (
        <div className="absolute inset-0 z-[800] grid place-items-center bg-paper-3/85 backdrop-blur-[1px]">
          <div className="flex flex-col items-center gap-3 text-ink">
            <RefreshCw size={22} className="animate-spin text-sea" />
            <p className="label-cap text-[0.62rem]">Memuat peta OpenStreetMap…</p>
          </div>
        </div>
      )}

      {mapState === "error" && (
        <div className="absolute inset-x-3 top-16 z-[810] flex flex-wrap items-start gap-3 rounded-md border border-stamp/40 bg-[#fff7f2] px-4 py-3 shadow-lg sm:right-3">
          <TriangleAlert size={16} className="mt-0.5 shrink-0 text-stamp" />
          <div className="min-w-[12rem] flex-1">
            <p className="label-cap text-[0.58rem] text-stamp">Peta tidak dapat dimuat</p>
            <p className="mt-1 text-[0.8rem] leading-snug text-ink">
              Ubin OpenStreetMap tidak tersedia (jaringan terputus atau diblokir).{" "}
              <strong className="font-600">Permainan tetap dapat digunakan</strong> — buka daftar
              misi untuk melanjutkan.
            </p>
          </div>
          <button
            onClick={retry}
            className="rounded-md bg-ink px-3 py-2 text-[0.75rem] font-600 text-paper transition hover:bg-ink-mid"
          >
            Coba lagi
          </button>
        </div>
      )}

      <MapLegend
        completedCount={completedCount}
        collapsed={legendCollapsed}
        onToggle={() => setLegendCollapsed((c) => !c)}
        selectedId={selected?.id ?? null}
        mobileHidden={Boolean(selected)}
        doneIds={LOCATIONS.filter((l) => profile.results[l.missionId]).map((l) => l.id)}
        onSelect={selectFromLegend}
      />

      {/* panel detail titik */}
      {selected && (
        <div className="absolute inset-x-2 bottom-2 z-[820] max-h-[52%] overflow-y-auto rounded-lg border border-rule bg-[#fffefb] shadow-[0_18px_40px_rgba(7,26,51,0.22)] lg:inset-x-auto lg:bottom-auto lg:right-3 lg:top-16 lg:max-h-[calc(100%-6rem)] lg:w-[23rem]">
          <div className="flex items-center gap-2 border-b border-rule bg-ink px-4 py-2.5 text-paper">
            <span className="label-cap text-[0.58rem] text-sea-light">{selected.code}</span>
            <span className="h-3 w-px bg-paper/25" />
            <span className="label-cap truncate text-[0.58rem] text-paper/70">
              {selected.categoryLabel}
            </span>
            <button
              onClick={() => setSelected(null)}
              aria-label="Tutup panel titik"
              className="ml-auto rounded p-1 text-paper/60 transition hover:bg-white/10 hover:text-paper"
            >
              <X size={14} />
            </button>
          </div>

          <div className="px-4 py-4">
            <h3 className="font-display text-lg font-800 leading-tight text-ink">
              {selected.name}
            </h3>
            <p className="mt-2 text-[0.83rem] leading-relaxed text-mute">
              {selected.description}
            </p>

            <div className="mt-3 rounded-md border border-rule bg-paper px-3 py-2.5">
              <p className="label-cap text-[0.55rem] text-sea">Catatan edukatif</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-ink">
                {selected.educationalNote}
              </p>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-rule px-3 py-2">
                <dt className="label-cap text-[0.52rem] text-mute">Status misi</dt>
                <dd className="mt-0.5 font-mono text-[0.75rem] font-600 text-ink">
                  {hydrated && profile.results[selected.missionId] ? "Selesai" : "Belum selesai"}
                </dd>
              </div>
              <div className="rounded-md border border-rule px-3 py-2">
                <dt className="label-cap text-[0.52rem] text-mute">Koordinat</dt>
                <dd className="mt-0.5 font-mono text-[0.7rem] tnum text-ink">
                  {formatCoord(selected.coordinates)}
                </dd>
              </div>
            </dl>

            <button
              onClick={() => router.push(`/missions/${selected.missionId}`)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-stamp px-4 py-3 text-sm font-700 text-white transition hover:brightness-95"
            >
              {profile.results[selected.missionId] ? "Tinjau Misi" : "Mulai Misi"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default InteractiveMap;


