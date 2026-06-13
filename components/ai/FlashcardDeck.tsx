"use client";

import { useState } from "react";
import { Layers, RefreshCw, ChevronLeft, ChevronRight, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import type { Flashcard } from "@/lib/definitions";

interface FlashcardDeckProps {
  documentId: string;
  initialFlashcards?: Flashcard[];
}

function FlipCard({ card, index, total }: { card: Flashcard; index: number; total: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-xs text-ink-muted">
        {index + 1} / {total}
      </span>
      <div
        className="perspective w-full max-w-lg cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
        aria-label={flipped ? "Show question" : "Show answer"}
      >
        <div
          className={[
            "preserve-3d relative transition-transform duration-500",
            flipped ? "[transform:rotateY(180deg)]" : "",
          ].join(" ")}
          style={{ height: "220px" }}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 rounded-[var(--radius-xl)] bg-surface-100 border border-black/10 flex flex-col items-center justify-center p-8 text-center shadow-[var(--shadow-card)]">
            <span className="text-xs font-medium text-brand-400 mb-3 uppercase tracking-wider">Question</span>
            <p className="text-lg font-medium text-ink-primary leading-snug">{card.front}</p>
            <span className="absolute bottom-4 text-xs text-ink-muted">Click to reveal</span>
          </div>
          {/* Back */}
          <div
            className="backface-hidden absolute inset-0 rounded-[var(--radius-xl)] bg-gradient-to-br from-brand-500/10 to-surface-100 border border-brand-500/20 flex flex-col items-center justify-center p-8 text-center shadow-[var(--shadow-card)]"
            style={{ transform: "rotateY(180deg)" }}
          >
            <span className="text-xs font-medium text-success mb-3 uppercase tracking-wider">Answer</span>
            <p className="text-base text-ink-primary leading-relaxed">{card.back}</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-ink-muted">
        {flipped ? "✓ Answer shown" : "Tap card to flip"}
      </p>
    </div>
  );
}

export function FlashcardDeck({ documentId, initialFlashcards = [] }: FlashcardDeckProps) {
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialFlashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generateFlashcards() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate flashcards");
      setFlashcards(data.flashcards);
      setCurrentIndex(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
          <Spinner className="w-7 h-7" />
        </div>
        <div className="text-center">
          <p className="font-medium text-ink-primary">Creating flashcards…</p>
          <p className="text-sm text-ink-muted mt-1">AI is building your study set</p>
        </div>
      </div>
    );
  }

  if (flashcards.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="w-16 h-16 rounded-[var(--radius-xl)] bg-[oklch(77%_0.15_265/0.1)] border border-[oklch(77%_0.15_265/0.2)] flex items-center justify-center">
          <Layers className="w-8 h-8 text-[oklch(77%_0.15_265)]" />
        </div>
        <div>
          <h3 className="font-semibold text-ink-primary">No flashcards yet</h3>
          <p className="text-sm text-ink-muted mt-1 max-w-sm">
            Generate a set of study flashcards from your document
          </p>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button onClick={generateFlashcards}>
          <Sparkles className="w-4 h-4" />
          Generate Flashcards
        </Button>
      </div>
    );
  }

  const current = flashcards[currentIndex];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[oklch(77%_0.15_265)]" />
          <span className="text-sm font-medium text-ink-secondary">
            {flashcards.length} Flashcards
          </span>
        </div>
        <button
          onClick={generateFlashcards}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-sm)] text-xs text-ink-muted hover:text-ink-primary hover:bg-black/[0.06] transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
      </div>

      <FlipCard card={current} index={currentIndex} total={flashcards.length} />

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 hover:border-brand-500/30 hover:bg-brand-500/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="flex gap-1.5">
          {flashcards.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={[
                "rounded-full transition-all duration-200",
                i === currentIndex
                  ? "w-6 h-2 bg-brand-500"
                  : "w-2 h-2 bg-surface-400 hover:bg-surface-500",
              ].join(" ")}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentIndex((i) => Math.min(flashcards.length - 1, i + 1))}
          disabled={currentIndex === flashcards.length - 1}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 hover:border-brand-500/30 hover:bg-brand-500/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Restart */}
      {currentIndex === flashcards.length - 1 && (
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentIndex(0)}
            className="flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
