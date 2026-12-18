import type { LocationCategory, MissionResult } from "@/types";

export const CATEGORY_COLOR: Record<LocationCategory, string> = {
  rumah: "#123E6B",
  apotek: "#0F766E",
  puskesmas: "#E86A33",
  sekolah: "#1C6FA8",
  lingkungan: "#9A6B2F",
};

interface MapMarkerProps {
  index: number;
  category: LocationCategory;
  completed: boolean;
  active: boolean;
}

/**
 * Membuat ikon marker berbasis div agar tidak bergantung pada aset gambar Leaflet.
 * Penanda selesai diberi lencana centang, penanda belum selesai berupa cincin luar tipis.
 */
export function buildMarkerIcon({ index, category, completed, active }: MapMarkerProps) {
  const color = CATEGORY_COLOR[category];
  const ring = completed ? "#0B2545" : color;
  const ringWidth = completed ? 4 : 3;
  const scale = active ? 1.12 : 1;

  const html = `
    <span class="gq-pin" style="--pin:${color};--ring:${ring};--rw:${ringWidth}px;transform:scale(${scale})">
      <span class="gq-pin-num">${completed ? "✓" : String(index).padStart(2, "0")}</span>
      ${completed ? '<span class="gq-pin-flag"></span>' : ""}
    </span>
  `;

  return {
    html,
    className: "gq-marker",
    iconSize: [30, 30] as [number, number],
    iconAnchor: [15, 15] as [number, number],
    popupAnchor: [0, -18] as [number, number],
  };
}

export interface MarkerSpec {
  id: string;
  index: number;
  category: LocationCategory;
  completed: boolean;
}

export type { MissionResult };
