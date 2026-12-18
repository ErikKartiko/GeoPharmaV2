import type { AnswerMap, Mission, MissionResult, Question } from "@/types";
import { earnedXp, scorePercent } from "./scoring";

export interface QuestionGrade {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean;
}

export function gradeQuiz(mission: Mission, answers: AnswerMap): QuestionGrade[] {
  return mission.questions.map((q) => {
    const selectedIndex = answers[q.id];
    const has = typeof selectedIndex === "number";
    return {
      question: q,
      selectedIndex: has ? selectedIndex : null,
      isCorrect: has && selectedIndex === q.correctIndex,
    };
  });
}

export function summarize(mission: Mission, answers: AnswerMap): {
  grades: QuestionGrade[];
  correct: number;
  incorrect: number;
  total: number;
  percent: number;
} {
  const grades = gradeQuiz(mission, answers);
  const correct = grades.filter((g) => g.isCorrect).length;
  const total = mission.questions.length;
  return {
    grades,
    correct,
    incorrect: total - correct,
    total,
    percent: scorePercent(correct, total),
  };
}

/**
 * Menyelesaikan misi. XP hanya diberikan sekali untuk satu misi —
 * pengulangan menghasilkan status `replayed` tanpa XP tambahan.
 */
export function completeMission(
  mission: Mission,
  answers: AnswerMap,
  existing: MissionResult | undefined,
): MissionResult {
  const { correct, total, incorrect, percent } = summarize(mission, answers);
  const alreadyDone = Boolean(existing);
  return {
    missionId: mission.id,
    correct,
    incorrect,
    total,
    scorePercent: percent,
    // XP kumulatif misi ini. Pengulangan tidak menambah XP, sehingga nilainya dipertahankan.
    xpEarned: alreadyDone ? (existing?.xpEarned ?? 0) : earnedXp(correct, true),
    completedAt: new Date().toISOString(),
    replayed: alreadyDone,
  };
}

export function formatCoord([lat, lng]: [number, number]): string {
  const ns = lat >= 0 ? "LU" : "LS";
  const ew = lng >= 0 ? "BT" : "BB";
  return `${Math.abs(lat).toFixed(4)}° ${ns} · ${Math.abs(lng).toFixed(4)}° ${ew}`;
}

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}
