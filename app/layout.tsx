import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "StudyAI — AI-Powered Study Companion",
    template: "%s | StudyAI",
  },
  description:
    "Transform your PDFs into summaries, flashcards, and quizzes with AI. Study smarter, not harder.",
  keywords: ["AI study", "flashcards", "PDF summary", "quiz generator", "study app"],
  openGraph: {
    title: "StudyAI — AI-Powered Study Companion",
    description:
      "Transform your PDFs into summaries, flashcards, and quizzes with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
