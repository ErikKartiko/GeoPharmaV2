"use client";

import { ArrowRight, Check, Info, X } from "lucide-react";
import type { QuestionGrade } from "@/lib/game-engine";

const LETTERS = ["A", "B", "C", "D"];

interface AnswerFeedbackProps {
  grade: QuestionGrade;
  isLast: boolean;
  onContinue: () => void;
}

export function AnswerFeedback({ grade, isLast, onContinue }: AnswerFeedbackProps) {
  const correct = grade.isCorrect;
  const q = grade.question;

  return (
    <div
      className={`overflow-hidden rounded-lg border ${
        correct ? "border-sea/45" : "border-stamp/50"
      }`}
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-3 ${
          correct ? "bg-sea text-white" : "bg-stamp text-white"
        }`}
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
          {correct ? <Check size={14} /> : <X size={14} />}
        </span>
        <span className="font-display text-[0.95rem] font-700">
          {correct ? "Jawaban benar" : "Jawaban belum tepat"}
        </span>
        <span className="label-cap ml-auto text-[0.55rem] opacity-90">
          {correct ? "+10 XP" : "+0 XP"}
        </span>
      </div>

      <div className="bg-white px-4 py-4">
        {!correct && grade.selectedIndex !== null && (
          <p className="text-[0.86rem] leading-relaxed text-ink">
            Pilihan Anda:{" "}
            <span className="font-600 text-stamp">
              {LETTERS[grade.selectedIndex]}. {q.options[grade.selectedIndex]}
            </span>
          </p>
        )}

        <p className="mt-1 text-[0.86rem] leading-relaxed text-ink">
          Jawaban yang tepat:{" "}
          <span className="font-600 text-sea">
            {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
          </span>
        </p>

        <div className="mt-3 flex gap-2.5 rounded-md border border-rule bg-paper px-3.5 py-3">
          <Info size={15} className="mt-0.5 shrink-0 text-ink" />
          <div>
            <p className="label-cap text-[0.52rem] text-mute">Penjelasan edukatif</p>
            <p className="mt-1 text-[0.85rem] leading-[1.7] text-ink">{q.explanation}</p>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-3 text-sm font-700 text-paper transition hover:bg-ink-mid"
        >
          {isLast ? "Lihat hasil misi" : "Lanjut ke soal berikutnya"}
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
