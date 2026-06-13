import Link from "next/link";
import { FileText, Trash2, ExternalLink, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { deleteDocument } from "@/app/actions/documents";
import { Badge } from "@/components/ui/Badge";
import type { Document } from "@/lib/definitions";

const statusConfig = {
  uploaded: { label: "Ready", variant: "default" as const, icon: Clock },
  processing: { label: "Processing", variant: "warning" as const, icon: Loader2 },
  ready: { label: "Complete", variant: "success" as const, icon: CheckCircle2 },
  error: { label: "Error", variant: "danger" as const, icon: AlertCircle },
};

export function DocumentCard({ document }: { document: Document }) {
  const config = statusConfig[document.status];
  const StatusIcon = config.icon;
  const date = new Date(document.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="group relative flex flex-col bg-surface-100 border border-black/10 rounded-[var(--radius-lg)] p-5 hover:border-brand-500/25 transition-all duration-200 hover:shadow-[var(--shadow-card)]">
      {/* Icon + Status */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-[var(--radius-md)] bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
          <FileText className="w-5 h-5 text-brand-400" />
        </div>
        <Badge variant={config.variant}>
          <StatusIcon className={["w-3 h-3", document.status === "processing" ? "animate-spin" : ""].join(" ")} />
          {config.label}
        </Badge>
      </div>

      {/* Title */}
      <Link href={`/dashboard/${document.id}`} className="flex-1 mb-3">
        <h3 className="font-medium text-ink-primary line-clamp-2 group-hover:text-brand-300 transition-colors leading-snug">
          {document.title}
        </h3>
      </Link>

      {/* Meta */}
        <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1.5 text-xs text-ink-muted">
          <Clock className="w-3 h-3" />
          {date}
        </div>
        {document.file_size && (
          <span className="text-xs text-ink-muted">
            {(document.file_size / 1024 / 1024).toFixed(1)} MB
          </span>
        )}
      </div>

      {/* Hover Actions */}
      <div className="absolute inset-x-5 bottom-5 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity mt-3">
        <Link
          href={`/dashboard/${document.id}`}
          className="flex-1 flex items-center justify-center gap-1.5 h-8 rounded-[var(--radius-md)] bg-brand-500/15 border border-brand-500/25 text-brand-300 text-xs font-medium hover:bg-brand-500/25 transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Open
        </Link>
        <form
          action={async () => {
            "use server";
            await deleteDocument(document.id);
          }}
        >
          <button
            type="submit"
            className="h-8 w-8 flex items-center justify-center rounded-[var(--radius-md)] bg-danger/10 border border-danger/20 text-danger hover:bg-danger/20 transition-colors"
            title="Delete document"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
