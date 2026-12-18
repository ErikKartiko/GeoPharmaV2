"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleDashed, Zap } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { useGame } from "@/lib/game-context";
import type { AnswerMap, Mission, MissionResult } from "@/types";
import { ScenarioPanel } from "./ScenarioPanel";
import { QuizQuestion } from "./QuizQuestion";
import { AnswerFeedback } from "./AnswerFeedback";
import { MissionResultView } from "./MissionResultView";

type Phase = "scenario" | "quiz" | "result";

export function MissionDetail({ mission }: { mission: Mission }) {
  const { profile, hydrated, finishMission } = useGame();
  const [phase, setPhase] = useState<Phase>("scenario");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState<MissionResult | null>(null);

  const existing = hydrated ? profile.results[mission.id] : undefined;
  const loc = LOCATIONS.find((l) => l.id === mission.locationId);
  const question = mission.questions[qIndex];
  const selected = answers[question.id] ?? null;

  const handleSelect = (i: number) => {
    if (revealed) return;
    setAnswers((prev) => ({ ...prev, [question.id]: i }));
    setRevealed(true);
  };

  const handleContinue = () => {
    if (qIndex < mission.questions.length - 1) {
      setQIndex((i) => i + 1);
      setRevealed(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const finalResult = finishMission(mission, answers);
    setResult(finalResult);
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setPhase("scenario");
    setQIndex(0);
    setAnswers({});
    setRevealed(false);
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      {/* header misi */}
      <div className="mb-4">
        <Link
          href="/missions"
          className="inline-flex items-center gap-1.5 text-[0.78rem] font-600 text-mute transition hover:text-ink"
        >
          <ArrowLeft size={14} /> Daftar misi
        </Link>

        <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label-cap rounded-sm bg-ink px-2 py-1 text-[0.55rem] text-paper">
                {mission.code}
              </span>
              <span className="label-cap rounded-sm border border-rule bg-white px-2 py-1 text-[0.55rem] text-sea">
                {loc?.code} · {mission.categoryLabel}
              </span>
              <span
                className={`label-cap rounded-sm px-2 py-1 text-[0.55rem] ${
                  existing ? "bg-sea text-white" : "bg-stamp text-white"
                }`}
              >
                {existing ? "Selesai" : "Belum selesai"}
              </span>
            </div>
            <h1 className="mt-2.5 font-display text-2xl font-800 leading-tight tracking-tight text-ink sm:text-3xl">
              {mission.title}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 rounded-md border border-rule bg-white px-3.5 py-2.5">
            <Zap size={15} className="text-stamp" />
            <div>
              <p className="label-cap text-[0.5rem] text-mute">Imbalan maksimum</p>
              <p className="font-mono text-sm font-600 tnum text-ink">50 XP</p>
            </div>
          </div>
        </div>

        {existing && phase === "scenario" && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md border border-sea/40 bg-sea/8 px-4 py-3 text-[0.82rem] text-ink">
            <CheckCircle2 size={15} className="text-sea" />
            <span>
              Misi sudah diselesaikan pada {existing.completedAt.slice(0, 10)} dengan skor{" "}
              <strong className="font-600">
                {existing.correct}/{existing.total} ({existing.scorePercent}%)
              </strong>
              . Mengulang tidak menambah XP.
            </span>
            <button
              onClick={restart}
              className="ml-auto rounded-md border border-sea px-3 py-1.5 text-[0.76rem] font-600 text-sea transition hover:bg-sea hover:text-white"
            >
              Tinjau materi
            </button>
          </div>
        )}
      </div>

      {/* alur: skenario → kuis → hasil */}
      {phase === "scenario" && (
        <ScenarioPanel
          mission={mission}
          alreadyCompleted={Boolean(existing)}
          onStart={() => {
            setPhase("quiz");
            setQIndex(0);
            setAnswers({});
            setRevealed(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}

      {phase === "quiz" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="label-cap text-[0.55rem] text-mute">
              Kemajuan · {answeredCount}/{mission.questions.length} terjawab
            </span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-3">
              <span
                className="block h-full rounded-full bg-sea transition-[width] duration-500 ease-out"
                style={{ width: `${(answeredCount / mission.questions.length) * 100}%` }}
              />
            </span>
            <button
              onClick={() => setPhase("scenario")}
              className="label-cap text-[0.55rem] text-mute transition hover:text-ink"
            >
              Keluar
            </button>
          </div>

          <QuizQuestion
            question={question}
            index={qIndex}
            total={mission.questions.length}
            selected={selected}
            revealed={revealed}
            onSelect={handleSelect}
          />

          {revealed && selected !== null && (
            <AnswerFeedback
              grade={{
                question,
                selectedIndex: selected,
                isCorrect: selected === question.correctIndex,
              }}
              isLast={qIndex === mission.questions.length - 1}
              onContinue={handleContinue}
            />
          )}
        </div>
      )}

      {phase === "result" && result && (
        <MissionResultView mission={mission} result={result} />
      )}

      {phase !== "result" && (
        <div className="mt-5 flex items-center gap-2 text-[0.74rem] text-mute">
          <CircleDashed size={13} />
          Sumber materi disusun untuk pembelajaran farmasi tingkat dasar. Bukan rekomendasi
          diagnosis atau terapi pribadi.
        </div>
      )}
    </div>
  );
}
