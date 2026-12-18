import type { Achievement } from "@/types";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "penjelajah-pemula",
    name: "Penjelajah Pemula",
    description: "Selesaikan misi pertama Anda di peta eksplorasi.",
    icon: "compass",
    requirement: "first",
  },
  {
    id: "penjaga-obat",
    name: "Penjaga Obat",
    description: "Selesaikan misi penyimpanan obat di rumah (SIM-01).",
    icon: "shield",
    requirement: "rumah",
  },
  {
    id: "sahabat-antibiotik",
    name: "Sahabat Antibiotik",
    description: "Selesaikan misi penggunaan antibiotik di puskesmas (SIM-03).",
    icon: "pill",
    requirement: "puskesmas",
  },
  {
    id: "pembelajar-aktif",
    name: "Pembelajar Aktif",
    description: "Selesaikan tiga misi edukatif yang berbeda.",
    icon: "flame",
    requirement: "three",
  },
  {
    id: "geopharma-master",
    name: "GeoPharma Master",
    description: "Selesaikan kelima misi di peta eksplorasi Jember.",
    icon: "award",
    requirement: "all",
  },
];
