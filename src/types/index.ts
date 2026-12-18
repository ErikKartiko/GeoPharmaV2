export type LocationCategory =
  | "rumah"
  | "apotek"
  | "puskesmas"
  | "sekolah"
  | "lingkungan";

export interface EduLocation {
  id: string;
  code: string;
  name: string;
  category: LocationCategory;
  categoryLabel: string;
  /** [lat, lng] — titik simulasi (fiktif) di sekitar Jember, Jawa Timur */
  coordinates: [number, number];
  description: string;
  /** Penjelasan edukatif panjang yang tampil di popup & detail */
  educationalNote: string;
  missionId: string;
  isSimulation: true;
}

export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Mission {
  id: string;
  locationId: string;
  code: string;
  title: string;
  category: LocationCategory;
  categoryLabel: string;
  scenario: string;
  objective: string;
  instructions: string[];
  objectives: string[];
  questions: Question[];
  takeaway: string;
  reflectionPrompt: string;
  xpMax: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: "first" | "rumah" | "puskesmas" | "three" | "all";
}

export interface MissionResult {
  missionId: string;
  correct: number;
  total: number;
  incorrect: number;
  scorePercent: number;
  xpEarned: number;
  completedAt: string;
  /** true bila misi sudah pernah selesai dan diulang tanpa XP tambahan */
  replayed: boolean;
}

export interface PlayerProfile {
  name: string;
  xp: number;
  results: Record<string, MissionResult>;
  achievements: string[];
  lastPlayed: string | null;
  createdAt: string;
}

export type AnswerMap = Record<string, number>;
