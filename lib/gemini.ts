import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Flashcard, QuizQuestion } from "./definitions";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

function getModel() {
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
}

export async function generateSummary(text: string): Promise<string> {
  const model = getModel();
  const prompt = `You are an expert study assistant. Create a comprehensive, well-structured summary of the following document text. 
  
Format the summary with:
- A brief overview (2-3 sentences)
- Key concepts (bullet points)
- Main takeaways (3-5 points)

Keep the tone academic but accessible. Document text:

${text.slice(0, 30000)}`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function generateFlashcards(
  text: string,
  count: number = 10
): Promise<Omit<Flashcard, "id" | "document_id" | "user_id" | "created_at">[]> {
  const model = getModel();
  const prompt = `You are an expert educator. Create exactly ${count} high-quality flashcards from the following document text.

Return ONLY a valid JSON array with this exact structure (no markdown, no explanation):
[
  {
    "front": "Question or concept",
    "back": "Answer or explanation"
  }
]

Make questions clear and specific. Answers should be concise but complete. Document text:

${text.slice(0, 25000)}`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text().trim();

  // Strip markdown code blocks if present
  const jsonText = responseText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  return JSON.parse(jsonText);
}

export async function generateQuiz(
  text: string,
  count: number = 8
): Promise<QuizQuestion[]> {
  const model = getModel();
  const prompt = `You are an expert educator. Create exactly ${count} multiple-choice quiz questions from the following document text.

Return ONLY a valid JSON array with this exact structure (no markdown, no explanation):
[
  {
    "question": "Clear question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct_index": 0,
    "explanation": "Brief explanation of the correct answer"
  }
]

Make questions varied in difficulty. Ensure only one answer is clearly correct. Document text:

${text.slice(0, 25000)}`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text().trim();

  const jsonText = responseText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  return JSON.parse(jsonText);
}
