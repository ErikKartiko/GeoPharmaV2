"use client";

import type { Question } from "@/types";

const LETTERS = ["A", "B", "C", "D"];

interface QuizQuestionProps {
  question: Question;
  index: number;
  total: number;
  selected: number | null;
  revealed: boolean;
  onSelect: (i: number) => void;
}

export function QuizQuestion({
  question,
  index,
  total,
  selected,
  revealed,
  onSelect,
}: QuizQuestionProps) {
  return (
    <div className="card-sheet overflow-hidden">
      <div className="flex items-center gap-3 bg-ink px-4 py-2.5 text-paper">
        <span className="label-cap text-[0.55rem] text-sea-light">
          Soal {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
        <span className="h-3 w-px bg-paper/25" />
        <span className="label-cap text-[0.55rem] text-paper/70">Pilihan ganda</span>
        <div className="ml-auto flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-5 rounded-full ${
                i < index ? "bg-sea-light" : i === index ? "bg-stamp" : "bg-paper/25"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 py-5 sm:px-5">
        <h2 className="font-display text-[1.08rem] font-700 leading-snug text-ink sm:text-[1.18rem]">
          {question.prompt}
        </h2>

        <div className="mt-4 space-y-2.5">
          {question.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === question.correctIndex;
            const showState = revealed;

            let state = "border-rule bg-white hover:border-ink/45 hover:bg-paper-2/60";
            if (showState && isCorrect) state = "border-sea bg-sea/8";
            else if (showState && isSelected && !isCorrect) state = "border-stamp bg-stamp/8";
            else if (showState) state = "border-rule bg-white opacity-60";

            return (
              <button
                key={i}
                onClick={() => !revealed && onSelect(i)}
                disabled={revealed}
                aria-pressed={isSelected}
                className={`flex w-full items-start gap-3 rounded-md border px-3.5 py-3.5 text-left transition-all duration-150 disabled:cursor-default ${state}`}
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-sm font-mono text-[0.78rem] font-600 ${
                    showState && isCorrect
                      ? "bg-sea text-white"
                      : showState && isSelected
                        ? "bg-stamp text-white"
                        : "bg-paper-2 text-ink"
                  }`}
                >
                  {LETTERS[i]}
                </span>
                <span className="flex-1 text-[0.9rem] leading-relaxed text-ink">{opt}</span>
                {showState && isCorrect && (
                  <span className="label-cap mt-1 text-[0.5rem] text-sea">Benar</span>
                )}
                {showState && isSelected && !isCorrect && (
                  <span className="label-cap mt-1 text-[0.5rem] text-stamp">Pilihan Anda</span>
                )}
              </button>
            );
          })}
        </div>

        {!revealed && (
          <p className="label-cap mt-4 text-[0.55rem] text-mute">
            Pilih satu jawaban — jawaban tidak dapat diubah setelah dikirim
          </p>
        )}
      </div>
    </div>
  );
}
