"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface UploadDropzoneProps {
  onUploadComplete?: (document: { id: string; title: string }) => void;
}

type UploadState = "idle" | "uploading" | "success" | "error";

export function UploadDropzone({ onUploadComplete }: UploadDropzoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const f = acceptedFiles[0];
    if (f) {
      setFile(f);
      setError(null);
      setUploadState("idle");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxSize: 20 * 1024 * 1024, // 20MB
    maxFiles: 1,
    onDropRejected: (rejections) => {
      const err = rejections[0]?.errors[0];
      if (err?.code === "file-too-large") setError("File must be under 20MB.");
      else if (err?.code === "file-invalid-type") setError("Only PDF files are supported.");
      else setError("File rejected. Please try again.");
    },
  });

  async function handleUpload() {
    if (!file) return;
    setUploadState("uploading");
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", file.name.replace(/\.pdf$/i, ""));

    try {
      // Simulate progress for UX
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 10, 85));
      }, 300);

      const res = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      clearInterval(interval);
      setProgress(100);

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await res.json();
      setUploadState("success");
      onUploadComplete?.(data.document);
    } catch (err) {
      setUploadState("error");
      setError(err instanceof Error ? err.message : "Upload failed");
    }
  }

  function reset() {
    setFile(null);
    setUploadState("idle");
    setError(null);
    setProgress(0);
  }

  if (uploadState === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <div className="w-16 h-16 rounded-full bg-success/15 border border-success/30 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <div>
          <p className="font-semibold text-ink-primary">Uploaded successfully!</p>
          <p className="text-sm text-ink-muted mt-1">Your document is ready for AI processing.</p>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          Upload another
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={[
          "relative border-2 border-dashed rounded-[var(--radius-xl)] p-10 text-center cursor-pointer transition-all duration-200",
          isDragActive
            ? "border-brand-500 bg-brand-500/5 scale-[1.01]"
            : "border-black/12 hover:border-brand-500/40 hover:bg-brand-500/3",
        ].join(" ")}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div
            className={[
              "w-14 h-14 rounded-[var(--radius-lg)] flex items-center justify-center transition-colors",
              isDragActive
                ? "bg-brand-500/20 text-brand-400"
                : "bg-surface-200 text-ink-muted",
            ].join(" ")}
          >
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <p className="font-medium text-ink-primary">
              {isDragActive ? "Drop your PDF here" : "Drop a PDF or click to browse"}
            </p>
            <p className="text-sm text-ink-muted mt-1">
              PDF files up to 20MB supported
            </p>
          </div>
        </div>
      </div>

      {/* Selected file */}
      {file && uploadState !== "uploading" && (
        <div className="flex items-center gap-3 p-3 rounded-[var(--radius-md)] bg-surface-100 border border-black/10">
          <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-brand-500/15 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-brand-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink-primary truncate">{file.name}</p>
            <p className="text-xs text-ink-muted">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={reset}
            className="p-1 rounded hover:bg-black/[0.06] text-ink-muted hover:text-ink-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Upload progress */}
      {uploadState === "uploading" && (
        <div className="space-y-2">
          <div className="flex items-center gap-3 p-3 rounded-[var(--radius-md)] bg-surface-100 border border-black/10">
            <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-brand-500/15 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-brand-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink-primary truncate">{file?.name}</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-surface-200 overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <span className="text-xs text-brand-400 shrink-0">{progress}%</span>
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-danger text-center">{error}</p>
      )}

      {file && uploadState === "idle" && (
        <Button onClick={handleUpload} fullWidth>
          <Upload className="w-4 h-4" />
          Upload document
        </Button>
      )}
    </div>
  );
}
