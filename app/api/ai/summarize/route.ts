import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSummary } from "@/lib/gemini";

// Basic PDF text extraction using buffer parsing
async function extractTextFromPDF(url: string): Promise<string> {
  const res = await fetch(url);
  const buffer = await res.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  // Simple extraction: look for text streams in PDF
  const text = new TextDecoder("latin1").decode(bytes);
  const textMatches: string[] = [];

  // Extract text between BT and ET markers (PDF text objects)
  const btEtRegex = /BT([\s\S]*?)ET/g;
  let match;
  while ((match = btEtRegex.exec(text)) !== null) {
    // Extract strings in parentheses or hex strings
    const inner = match[1];
    const strRegex = /\(([^)]*)\)/g;
    let strMatch;
    while ((strMatch = strRegex.exec(inner)) !== null) {
      const decoded = strMatch[1]
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, " ")
        .replace(/\\t/g, " ")
        .replace(/\\\\/g, "\\")
        .replace(/\\\(/g, "(")
        .replace(/\\\)/g, ")");
      if (decoded.trim().length > 0) {
        textMatches.push(decoded);
      }
    }
  }

  const extracted = textMatches.join(" ").replace(/\s+/g, " ").trim();
  return extracted || "This document appears to be an image-based PDF or has minimal extractable text. Please ensure the PDF contains selectable text.";
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { documentId } = await request.json();

    if (!documentId) {
      return NextResponse.json({ error: "Document ID required" }, { status: 400 });
    }

    // Get document
    const { data: doc } = await supabase
      .from("documents")
      .select("*")
      .eq("id", documentId)
      .eq("user_id", user.id)
      .single();

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Update status
    await supabase
      .from("documents")
      .update({ status: "processing" })
      .eq("id", documentId);

    // Extract text from PDF
    const text = await extractTextFromPDF(doc.file_url);

    // Generate summary with Gemini
    const summary = await generateSummary(text);

    // Save summary and update status
    await supabase
      .from("documents")
      .update({ summary, status: "ready" })
      .eq("id", documentId);

    return NextResponse.json({ summary });
  } catch (err) {
    console.error("Summarize error:", err);

    // Update status to error
    try {
      const { documentId } = await request.clone().json();
      if (documentId) {
        await supabase
          .from("documents")
          .update({ status: "error" })
          .eq("id", documentId);
      }
    } catch {}

    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate summary" },
      { status: 500 }
    );
  }
}
