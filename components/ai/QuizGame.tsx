"use client";

import { useState } from "react";
import { Brain, CheckCircle2, XCircle, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import type { QuizQuestion } from "@/lib/definitions";

interface QuizGameProps {
  documentId: string;
  initialQuestions?: QuizQuestion[];
}

type GameState = "idle" | "playing" | "answered" | "finished";

export function QuizGame({ documentId, initialQuestions = [] }: QuizGameProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(initialQuestions);
  const [gameState, setGameState] = useState<GameState>(
    initialQuestions.length > 0 ? "playing" : "idle"
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generateQuiz() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate quiz");
      setQuestions(data.questions);
      setCurrentIndex(0);
      setScore(0);
      setSelectedOption(null);
      setGameState("playing");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  function handleAnswer(optionIndex: number) {
    if (gameState !== "playing") return;
    setSelectedOption(optionIndex);
    setGameState("answered");
    if (optionIndex === questions[currentIndex].correct_index) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion() {
    if (currentIndex + 1 >= questions.length) {
      setGameState("finished");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setGameState("playing");
    }
  }

  function restart() {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setGameState("playing");
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
          <Spinner className="w-7 h-7" />
        </div>
        <div className="text-center">
          <p className="font-medium text-ink-primary">Building your quiz…</p>
          <p className="text-sm text-ink-muted mt-1">AI is crafting challenging questions</p>
        </div>
      </div>
    );
  }

  if (gameState === "idle") {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="w-16 h-16 rounded-[var(--radius-xl)] bg-[oklch(80%_0.18_75/0.1)] border border-[oklch(80%_0.18_75/0.2)] flex items-center justify-center">
          <Brain className="w-8 h-8 text-[oklch(80%_0.18_75)]" />
        </div>
        <div>
          <h3 className="font-semibold text-ink-primary">Ready to be tested?</h3>
          <p className="text-sm text-ink-muted mt-1 max-w-sm">
            Generate a multiple-choice quiz to test your knowledge
          </p>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button onClick={generateQuiz}>
          <Sparkles className="w-4 h-4" />
          Generate Quiz
        </Button>
      </div>
    );
  }

  if (gameState === "finished") {
    const pct = Math.round((score / questions.length) * 100);
    const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "📖";
    return (
      <div className="flex flex-col items-center gap-6 py-12 text-center">
        <div className="w-20 h-20 rounded-full bg-[oklch(72%_0.2_142/0.15)] border border-[oklch(72%_0.2_142/0.3)] flex items-center justify-center text-4xl">
          {emoji}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-ink-primary">Quiz Complete!</h3>
          <p className="text-ink-muted mt-2">
            You scored{" "}
            <span className="font-semibold text-ink-primary">
              {score}/{questions.length}
            </span>{" "}
            ({pct}%)
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="w-4 h-4" />
            Try again
          </Button>
          <Button onClick={generateQuiz}>
            <Sparkles className="w-4 h-4" />
            New quiz
          </Button>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const isAnswered = gameState === "answered";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-[oklch(80%_0.18_75)]" />
          <span className="text-sm font-medium text-ink-secondary">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-[oklch(80%_0.18_75)]" />
          <span className="text-sm font-medium text-[oklch(80%_0.18_75)]">{score} pts</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 rounded-full bg-surface-200">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-500"
          style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="p-6 rounded-[var(--radius-xl)] bg-surface-50 border border-black/10">
        <p className="text-base font-medium text-ink-primary leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correct_index;
          const isSelected = i === selectedOption;

          let optionClass =
            "w-full flex items-center gap-3 p-4 rounded-[var(--radius-lg)] border text-left transition-all duration-200 text-sm";

          if (!isAnswered) {
            optionClass +=
              " bg-surface-100 border-black/10 hover:border-brand-500/30 hover:bg-brand-500/5 cursor-pointer";
          } else if (isCorrect) {
            optionClass +=
              " bg-success/10 border-success/30 text-success";
          } else if (isSelected && !isCorrect) {
            optionClass +=
              " bg-danger/10 border-danger/30 text-danger";
          } else {
            optionClass += " bg-surface-100 border-black/5 opacity-50";
          }

          return (
            <button
              key={i}
              className={optionClass}
              onClick={() => handleAnswer(i)}
              disabled={isAnswered}
            >
              <span
                className={[
                  "w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0",
                  isAnswered && isCorrect
                    ? "border-success bg-success/20 text-success"
                    : isAnswered && isSelected && !isCorrect
                    ? "border-danger bg-danger/20 text-danger"
                    : "border-black/15 text-ink-muted",
                ].join(" ")}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{option}</span>
              {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
              {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isAnswered && question.explanation && (
        <div className="p-4 rounded-[var(--radius-lg)] bg-surface-100 border border-black/10">
          <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-1.5">
            Explanation
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}

      {isAnswered && (
        <div className="flex justify-end">
          <Button onClick={nextQuestion}>
            {currentIndex + 1 < questions.length ? "Next question →" : "See results"}
          </Button>
        </div>
      )}
    </div>
  );
}
