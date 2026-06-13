"use client";

import { useState } from "react";
import { Sparkles, RefreshCw, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

interface SummaryPanelProps {
  documentId: string;
  initialSummary?: string | null;
}

export function SummaryPanel({ documentId, initialSummary }: SummaryPanelProps) {
  const [summary, setSummary] = useState<string | null>(initialSummary || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function generateSummary() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate summary");
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard() {
    if (!summary) return;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
            <Spinner className="w-7 h-7" />
          </div>
          <div className="absolute inset-0 rounded-full animate-[pulse-glow_2s_ease-in-out_infinite]" />
        </div>
        <div className="text-center">
          <p className="font-medium text-ink-primary">Generating summary…</p>
          <p className="text-sm text-ink-muted mt-1">AI is analyzing your document</p>
        </div>
        {/* Skeleton lines */}
        <div className="w-full max-w-lg space-y-2 mt-4">
          {[100, 90, 95, 70, 85].map((w, i) => (
            <div key={i} className="skeleton h-3 rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="w-16 h-16 rounded-[var(--radius-xl)] bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-brand-400" />
        </div>
        <div>
          <h3 className="font-semibold text-ink-primary">No summary yet</h3>
          <p className="text-sm text-ink-muted mt-1 max-w-sm">
            Generate an AI-powered summary of your document in seconds
          </p>
        </div>
        {error && (
          <p className="text-sm text-danger max-w-xs">{error}</p>
        )}
        <Button onClick={generateSummary}>
          <Sparkles className="w-4 h-4" />
          Generate Summary
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="text-sm font-medium text-ink-secondary">AI Summary</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-sm)] text-xs text-ink-muted hover:text-ink-primary hover:bg-black/[0.06] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={generateSummary}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-sm)] text-xs text-ink-muted hover:text-ink-primary hover:bg-black/[0.06] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </button>
        </div>
      </div>
      <div
        className="ai-content prose-invert rounded-[var(--radius-lg)] bg-surface-50 border border-black/10 p-5 text-sm leading-relaxed whitespace-pre-wrap"
        dangerouslySetInnerHTML={{ __html: summary.replace(/\n/g, "<br/>") }}
      />
    </div>
  );
}
