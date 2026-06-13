import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateQuiz } from "@/lib/gemini";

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
    const { documentId, count = 8 } = await request.json();

    const { data: doc } = await supabase
      .from("documents")
      .select("*")
      .eq("id", documentId)
      .eq("user_id", user.id)
      .single();

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    const sourceText = doc.summary || (await extractTextFromPDF(doc.file_url));

    const questions = await generateQuiz(sourceText, count);

    // Save quiz to database
    const { data: quiz } = await supabase
      .from("quizzes")
      .insert({
        document_id: documentId,
        user_id: user.id,
        questions,
      })
      .select()
      .single();

    return NextResponse.json({ questions, quiz });
  } catch (err) {
    console.error("Quiz error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate quiz" },
      { status: 500 }
    );
  }
}
