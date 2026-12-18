import { ACHIEVEMENTS } from "@/data/achievements";
import { MISSIONS } from "@/data/missions";
import type { Achievement, PlayerProfile } from "@/types";

const MISSION_BY_REQ: Record<string, string> = {
  rumah: "misi-rumah",
  puskesmas: "misi-puskesmas",
};

function isUnlocked(a: Achievement, profile: PlayerProfile): boolean {
  const done = Object.keys(profile.results).length;
  switch (a.requirement) {
    case "first":
      return done >= 1;
    case "rumah":
      return Boolean(profile.results[MISSION_BY_REQ.rumah]);
    case "puskesmas":
      return Boolean(profile.results[MISSION_BY_REQ.puskesmas]);
    case "three":
      return done >= 3;
    case "all":
      return MISSIONS.every((m) => Boolean(profile.results[m.id]));
    default:
      return false;
  }
}

/** Kembalikan daftar id pencapaian yang sudah terbuka (diurutkan sesuai data). */
export function computeAchievements(profile: PlayerProfile): string[] {
  return ACHIEVEMENTS.filter((a) => isUnlocked(a, profile)).map((a) => a.id);
}

export function isAchievementUnlocked(id: string, profile: PlayerProfile): boolean {
  return profile.achievements.includes(id);
}

/** Pencapaian yang baru terbuka setelah sebuah misi selesai. */
export function newlyUnlocked(before: string[], after: string[]): string[] {
  return after.filter((id) => !before.includes(id));
}
