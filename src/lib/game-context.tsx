"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AnswerMap, Mission, MissionResult, PlayerProfile } from "@/types";
import { computeAchievements, newlyUnlocked } from "@/lib/achievements";
import { completeMission } from "@/lib/game-engine";
import { clearProfile, emptyProfile, loadProfile, saveProfile } from "@/lib/storage";

interface GameContextValue {
  profile: PlayerProfile;
  hydrated: boolean;
  justUnlocked: string[];
  setName: (name: string) => void;
  finishMission: (mission: Mission, answers: AnswerMap) => MissionResult;
  resetProgress: () => void;
  dismissUnlocked: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<PlayerProfile>(() => emptyProfile());
  const [hydrated, setHydrated] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState<string[]>([]);
  const firstLoad = useRef(true);

  useEffect(() => {
    const loaded = loadProfile();
    setProfile(loaded);
    setHydrated(true);
    firstLoad.current = false;
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveProfile(profile);
  }, [profile, hydrated]);

  const setName = useCallback((name: string) => {
    setProfile((prev) => ({
      ...prev,
      name: name.trim().slice(0, 40) || emptyProfile().name,
    }));
  }, []);

  const finishMission = useCallback(
    (mission: Mission, answers: AnswerMap): MissionResult => {
      const before = profile.achievements;
      const result = completeMission(mission, answers, profile.results[mission.id]);
      const merged: PlayerProfile = {
        ...profile,
        xp: profile.xp + (result.replayed ? 0 : result.xpEarned),
        results: { ...profile.results, [mission.id]: result },
        lastPlayed: result.completedAt,
        achievements: [],
      };
      merged.achievements = computeAchievements(merged);
      setProfile(merged);
      setJustUnlocked(newlyUnlocked(before, merged.achievements));
      return result;
    },
    [profile],
  );

  const resetProgress = useCallback(() => {
    clearProfile();
    setJustUnlocked([]);
    setProfile(emptyProfile());
  }, []);

  const dismissUnlocked = useCallback(() => setJustUnlocked([]), []);

  const value = useMemo(
    () => ({
      profile,
      hydrated,
      justUnlocked,
      setName,
      finishMission,
      resetProgress,
      dismissUnlocked,
    }),
    [profile, hydrated, justUnlocked, setName, finishMission, resetProgress, dismissUnlocked],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame harus dipakai di dalam GameProvider");
  return ctx;
}
