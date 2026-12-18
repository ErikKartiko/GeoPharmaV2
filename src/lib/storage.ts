import type { MissionResult, PlayerProfile } from "@/types";

const KEY = "geopharma-quest:profile:v1";

export const DEFAULT_NAME = "Penjelajah Baru";

export function emptyProfile(): PlayerProfile {
  return {
    name: DEFAULT_NAME,
    xp: 0,
    results: {},
    achievements: [],
    lastPlayed: null,
    createdAt: new Date().toISOString(),
  };
}

/** Validasi data mentah dari LocalStorage agar tidak merusak render. */
export function sanitizeProfile(raw: unknown): PlayerProfile {
  if (!raw || typeof raw !== "object") return emptyProfile();
  const p = raw as Partial<PlayerProfile>;

  const results: Record<string, MissionResult> = {};
  if (p.results && typeof p.results === "object") {
    for (const [id, r] of Object.entries(p.results as Record<string, MissionResult>)) {
      if (!r || typeof r !== "object") continue;
      const correct = Number(r.correct);
      const total = Number(r.total);
      if (!Number.isFinite(correct) || !Number.isFinite(total)) continue;
      results[id] = {
        missionId: id,
        correct: Math.max(0, Math.min(correct, total)),
        total,
        incorrect: Math.max(0, total - correct),
        scorePercent: Number.isFinite(r.scorePercent) ? r.scorePercent : 0,
        xpEarned: Number.isFinite(r.xpEarned) ? r.xpEarned : 0,
        completedAt:
          typeof r.completedAt === "string" ? r.completedAt : new Date().toISOString(),
        replayed: Boolean(r.replayed),
      };
    }
  }

  const achievements = Array.isArray(p.achievements)
    ? p.achievements.filter((a): a is string => typeof a === "string")
    : [];

  const name = typeof p.name === "string" && p.name.trim().length > 0
    ? p.name.trim().slice(0, 40)
    : DEFAULT_NAME;

  return {
    name,
    xp: Number.isFinite(p.xp) && (p.xp as number) > 0 ? Math.round(p.xp as number) : 0,
    results,
    achievements,
    lastPlayed: typeof p.lastPlayed === "string" ? p.lastPlayed : null,
    createdAt: typeof p.createdAt === "string" ? p.createdAt : new Date().toISOString(),
  };
}

export function loadProfile(): PlayerProfile {
  if (typeof window === "undefined") return emptyProfile();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyProfile();
    return sanitizeProfile(JSON.parse(raw));
  } catch {
    return emptyProfile();
  }
}

export function saveProfile(profile: PlayerProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    /* kuota penuh atau mode privat — permainan tetap berjalan di sesi ini */
  }
}

export function clearProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* abaikan */
  }
}
