import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateFlashcards } from "@/lib/gemini";

async function extractTextFromPDF(url: string): Promise<string> {
  const res = await fetch(url);
  const buffer = await res.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const text = new TextDecoder("latin1").decode(bytes);
  const textMatches: string[] = [];
  const btEtRegex = /BT([\s\S]*?)ET/g;
  let match;
  while ((match = btEtRegex.exec(text)) !== null) {
    const strRegex = /\(([^)]*)\)/g;
    let strMatch;
    while ((strMatch = strRegex.exec(match[1])) !== null) {
      const decoded = strMatch[1].replace(/\\n/g, "\n").replace(/\\\\/g, "\\");
      if (decoded.trim()) textMatches.push(decoded);
    }
  }
  return textMatches.join(" ").replace(/\s+/g, " ").trim() || "Document text unavailable.";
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
    const { documentId, count = 10 } = await request.json();

    const { data: doc } = await supabase
      .from("documents")
      .select("*")
      .eq("id", documentId)
      .eq("user_id", user.id)
      .single();

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Use existing summary text if available, otherwise extract
    const sourceText = doc.summary || (await extractTextFromPDF(doc.file_url));

    const cards = await generateFlashcards(sourceText, count);

    // Delete existing flashcards for this document
    await supabase.from("flashcards").delete().eq("document_id", documentId);

    // Save new flashcards
    const { data: flashcards } = await supabase
      .from("flashcards")
      .insert(
        cards.map((c) => ({
          document_id: documentId,
          user_id: user.id,
          front: c.front,
          back: c.back,
        }))
      )
      .select();

    return NextResponse.json({ flashcards });
  } catch (err) {
    console.error("Flashcard error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate flashcards" },
      { status: 500 }
    );
  }
}
