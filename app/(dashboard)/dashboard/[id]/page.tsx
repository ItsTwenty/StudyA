import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SummaryPanel } from "@/components/ai/SummaryPanel";
import { FlashcardDeck } from "@/components/ai/FlashcardDeck";
import { QuizGame } from "@/components/ai/QuizGame";
import { Badge } from "@/components/ui/Badge";
import { ChevronLeft, FileText, Calendar } from "lucide-react";
import type { Document, Flashcard, QuizQuestion } from "@/lib/definitions";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}

const TABS = [
  { id: "summary", label: "Summary" },
  { id: "flashcards", label: "Flashcards" },
  { id: "quiz", label: "Quiz" },
];

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("documents").select("title").eq("id", id).single();
  return { title: data?.title ?? "Document" };
}

export default async function DocumentPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { tab = "summary" } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: doc }, { data: rawFlashcards }, { data: rawQuizzes }] = await Promise.all([
    supabase
      .from("documents")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("flashcards")
      .select("*")
      .eq("document_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("quizzes")
      .select("*")
      .eq("document_id", id)
      .order("created_at", { ascending: false })
      .limit(1),
  ]);

  if (!doc) notFound();

  const document = doc as Document;
  const flashcards = (rawFlashcards as Flashcard[]) ?? [];
  const quizQuestions: QuizQuestion[] = rawQuizzes?.[0]?.questions ?? [];

  const date = new Date(document.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink-primary transition-colors mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to dashboard
      </Link>

      {/* Document header */}
      <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-brand-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-ink-primary leading-tight mb-2">
              {document.title}
            </h1>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge
                variant={
                  document.status === "ready" ? "success" :
                  document.status === "error" ? "danger" :
                  document.status === "processing" ? "warning" : "default"
                }
              >
                {document.status}
              </Badge>
              <span className="flex items-center gap-1 text-xs text-ink-muted">
                <Calendar className="w-3 h-3" />
                {date}
              </span>
              {document.file_size && (
                <span className="text-xs text-ink-muted">
                  {(document.file_size / 1024 / 1024).toFixed(1)} MB
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-surface-100 border border-black/10 rounded-[var(--radius-lg)] p-1">
        {TABS.map(({ id: tabId, label }) => (
          <Link
            key={tabId}
            href={`/dashboard/${id}?tab=${tabId}`}
            className={[
              "flex-1 text-center py-2 px-4 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-150",
              tab === tabId
                ? "bg-brand-500/15 text-brand-300 border border-brand-500/20"
                : "text-ink-muted hover:text-ink-primary",
            ].join(" ")}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-6">
        {tab === "summary" && (
          <SummaryPanel documentId={id} initialSummary={document.summary} />
        )}
        {tab === "flashcards" && (
          <FlashcardDeck documentId={id} initialFlashcards={flashcards} />
        )}
        {tab === "quiz" && (
          <QuizGame documentId={id} initialQuestions={quizQuestions} />
        )}
      </div>
    </div>
  );
}
