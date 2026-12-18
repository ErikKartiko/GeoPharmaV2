/** Skor & tingkatan pemain (gamification). */

export const XP_PER_CORRECT = 10;
export const XP_MISSION_BONUS = 20;
export const XP_MAX_PER_MISSION = 50;

export interface LevelInfo {
  level: number;
  min: number;
  max: number | null;
  label: string;
}

const LEVELS: LevelInfo[] = [
  { level: 1, min: 0, max: 49, label: "Level 1 — Penjelajah" },
  { level: 2, min: 50, max: 99, label: "Level 2 — Perintis" },
  { level: 3, min: 100, max: 149, label: "Level 3 — Penjaga" },
  { level: 4, min: 150, max: 199, label: "Level 4 — Analis" },
  { level: 5, min: 200, max: null, label: "Level 5 — Master" },
];

export const MAX_LEVEL = 5;

export function levelInfoForXp(xp: number): LevelInfo {
  const safeXp = Number.isFinite(xp) && xp > 0 ? xp : 0;
  const found = LEVELS.find((l) =>
    l.max === null ? safeXp >= l.min : safeXp >= l.min && safeXp <= l.max,
  );
  return found ?? LEVELS[0];
}

/** Progres 0–100 menuju level berikutnya (100% bila sudah level maksimum). */
export function levelProgress(xp: number): number {
  const info = levelInfoForXp(xp);
  if (info.max === null) return 100;
  const span = info.max - info.min + 1;
  return Math.min(100, Math.round(((xp - info.min) / span) * 100));
}

export function xpToNextLevel(xp: number): number {
  const info = levelInfoForXp(xp);
  if (info.max === null) return 0;
  return info.max - xp + 1;
}

export function scorePercent(correct: number, total: number): number {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

export function earnedXp(correct: number, completed: boolean): number {
  const base = correct * XP_PER_CORRECT;
  return completed ? base + XP_MISSION_BONUS : base;
}

export function totalPossibleXp(): number {
  return 5 * (3 * XP_PER_CORRECT + XP_MISSION_BONUS);
}
