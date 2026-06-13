import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { DocumentCard } from "@/components/dashboard/DocumentCard";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { UploadDropzone } from "@/components/dashboard/UploadDropzone";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FileText, Layers, Brain, Plus, Upload } from "lucide-react";
import type { Document } from "@/lib/definitions";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: documents }, { count: flashcardCount }, { count: quizCount }] =
    await Promise.all([
      supabase
        .from("documents")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("flashcards")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("quizzes")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
    ]);

  const docs = (documents as Document[]) || [];
  const readyDocs = docs.filter((d) => d.status === "ready" || d.summary);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-ink-primary">
            Welcome back, {user.user_metadata?.full_name?.split(" ")[0] || "there"} 👋
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Here&apos;s what you&apos;ve been studying
          </p>
        </div>
        <Link href="#upload">
          <Button size="sm">
            <Plus className="w-4 h-4" />
            New document
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatsCard
          label="Documents"
          value={docs.length}
          icon={<FileText className="w-4 h-4" />}
          description="Total uploaded"
          accent="brand"
        />
        <StatsCard
          label="Flashcard Sets"
          value={readyDocs.length}
          icon={<Layers className="w-4 h-4" />}
          description="Ready to study"
          accent="success"
        />
        <StatsCard
          label="Quizzes Taken"
          value={quizCount ?? 0}
          icon={<Brain className="w-4 h-4" />}
          description="All time"
          accent="warning"
        />
      </div>

      {/* Upload section */}
      <section id="upload" className="mb-10">
        <Card variant="elevated" padding="lg">
          <div className="flex items-center gap-2 mb-5">
            <Upload className="w-4 h-4 text-brand-400" />
            <h2 className="font-semibold text-ink-primary">Upload new document</h2>
          </div>
          <UploadDropzone />
        </Card>
      </section>

      {/* Documents grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-ink-primary">
            Your documents
            {docs.length > 0 && (
              <span className="ml-2 text-xs text-ink-muted font-normal">
                ({docs.length})
              </span>
            )}
          </h2>
        </div>

        {docs.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <div className="w-16 h-16 rounded-[var(--radius-xl)] bg-surface-200 flex items-center justify-center">
              <FileText className="w-8 h-8 text-ink-muted" />
            </div>
            <div>
              <p className="font-medium text-ink-secondary">No documents yet</p>
              <p className="text-sm text-ink-muted mt-1">
                Upload your first PDF to get started
              </p>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {docs.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
