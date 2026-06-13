import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import {
  Sparkles,
  FileText,
  Layers,
  Brain,
  Upload,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "StudyAI — AI-Powered Study Companion",
  description:
    "Upload PDFs and let AI generate summaries, flashcards, and quizzes. Study smarter, not harder.",
};

const FEATURES = [
  {
    icon: FileText,
    title: "AI Summaries",
    description:
      "Get comprehensive, structured summaries of any PDF document in seconds.",
    color: "brand",
  },
  {
    icon: Layers,
    title: "Smart Flashcards",
    description:
      "Auto-generate interactive flip cards from your documents for active recall.",
    color: "purple",
  },
  {
    icon: Brain,
    title: "Adaptive Quizzes",
    description:
      "Test your knowledge with multiple-choice quizzes built from your content.",
    color: "amber",
  },
  {
    icon: Upload,
    title: "Easy Upload",
    description:
      "Drag and drop any PDF. We handle the rest — extraction, analysis, and storage.",
    color: "green",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Powered by Google Gemini for lightning-fast AI generation.",
    color: "yellow",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description:
      "Row-level security ensures your documents are private and protected.",
    color: "blue",
  },
];

const TESTIMONIALS = [
  {
    quote: "StudyAI turned my 80-page textbook chapter into a perfect summary and 20 flashcards in under 30 seconds.",
    author: "Alex K.",
    role: "Medical Student",
    avatar: "AK",
  },
  {
    quote: "I went from spending 3 hours making flashcards to 10 minutes. Game changer for exam prep.",
    author: "Priya M.",
    role: "Law Student",
    avatar: "PM",
  },
  {
    quote: "The quiz feature is incredible. It asks exactly the right questions to test understanding.",
    author: "James T.",
    role: "CS Graduate",
    avatar: "JT",
  },
];

const STEPS = [
  { step: "01", title: "Upload your PDF", desc: "Drag and drop any PDF document — textbooks, papers, notes." },
  { step: "02", title: "AI processes it", desc: "Gemini reads and understands your content deeply." },
  { step: "03", title: "Study smarter", desc: "Use summaries, flashcards, and quizzes to ace your exams." },
];

const iconColorMap: Record<string, string> = {
  brand: "bg-brand-500/10 border-brand-500/20 text-brand-400",
  purple: "bg-[oklch(67%_0.2_300/0.1)] border-[oklch(67%_0.2_300/0.2)] text-[oklch(77%_0.15_300)]",
  amber: "bg-[oklch(80%_0.18_75/0.1)] border-[oklch(80%_0.18_75/0.2)] text-[oklch(80%_0.18_75)]",
  green: "bg-[oklch(72%_0.2_142/0.1)] border-[oklch(72%_0.2_142/0.2)] text-[oklch(72%_0.2_142)]",
  yellow: "bg-[oklch(90%_0.18_90/0.1)] border-[oklch(90%_0.18_90/0.2)] text-[oklch(90%_0.18_90)]",
  blue: "bg-[oklch(67%_0.2_220/0.1)] border-[oklch(67%_0.2_220/0.2)] text-[oklch(77%_0.15_220)]",
};

export default function LandingPage() {
  return (
    <div className="relative overflow-x-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[oklch(67%_0.2_300/0.04)] blur-[120px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-[oklch(72%_0.2_142/0.04)] blur-[100px]" />
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-medium mb-8 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Google Gemini 1.5
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink-primary leading-[1.08] mb-6 animate-fade-in-up">
          Study smarter with{" "}
          <span className="gradient-text">AI that reads</span>
          <br />
          <span className="gradient-text">for you</span>
        </h1>

        <p className="text-lg md:text-xl text-ink-secondary max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-100">
          Upload any PDF and get instant AI-generated summaries, interactive flashcards,
          and adaptive quizzes. Turn hours of studying into minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up delay-200">
          <Link href="/signup">
            <Button size="lg" className="shadow-[var(--shadow-glow)]">
              Start studying free
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline">
              View pricing
            </Button>
          </Link>
        </div>

        <p className="text-sm text-ink-muted mt-4 animate-fade-in delay-300">
          No credit card required · 3 free documents
        </p>

        {/* Hero visual */}
        <div className="mt-16 relative animate-fade-in-up delay-300">
          <div className="relative mx-auto max-w-4xl rounded-[var(--radius-2xl)] overflow-hidden border border-black/10 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.15)]">
            {/* Fake browser chrome */}
            <div className="bg-surface-100 border-b border-black/10 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[oklch(65%_0.22_25/0.7)]" />
                <div className="w-3 h-3 rounded-full bg-[oklch(80%_0.18_75/0.7)]" />
                <div className="w-3 h-3 rounded-full bg-[oklch(72%_0.2_142/0.7)]" />
              </div>
              <div className="flex-1 mx-4 h-5 rounded bg-surface-200 flex items-center justify-center">
                <span className="text-xs text-ink-muted">studyai.app/dashboard</span>
              </div>
            </div>
            {/* Dashboard preview */}
            <div className="bg-surface-50 p-6 grid grid-cols-3 gap-4 min-h-[320px]">
              {/* Left sidebar mockup */}
              <div className="col-span-1 space-y-2">
                {["Dashboard", "My Documents", "Settings"].map((item, i) => (
                  <div
                    key={item}
                    className={[
                      "h-9 rounded-[var(--radius-md)] flex items-center px-3 gap-2",
                      i === 0 ? "bg-brand-500/15 border border-brand-500/20" : "bg-surface-100",
                    ].join(" ")}
                  >
                    <div className={`w-3 h-3 rounded ${i === 0 ? "bg-brand-500" : "bg-surface-400"}`} />
                    <div className={`h-2 rounded flex-1 ${i === 0 ? "bg-brand-400/40" : "bg-surface-200"}`} />
                  </div>
                ))}
              </div>
              {/* Main area */}
              <div className="col-span-2 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {["Documents", "Summaries", "Quizzes"].map((label) => (
                    <div key={label} className="bg-surface-100 rounded-[var(--radius-lg)] p-3 border border-black/10">
                      <div className="h-6 w-8 rounded bg-brand-500/20 mb-2" />
                      <div className="h-2 rounded bg-surface-400 w-16 mb-1" />
                      <div className="h-1.5 rounded bg-surface-200 w-10" />
                    </div>
                  ))}
                </div>
                <div className="bg-surface-100 rounded-[var(--radius-lg)] p-4 border border-brand-500/15">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-4 h-4 rounded bg-brand-500/30" />
                    <div className="h-2 rounded bg-brand-400/40 w-24" />
                  </div>
                  {[95, 75, 85, 60].map((w, i) => (
                    <div key={i} className="skeleton h-2 rounded mb-2" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Glow under hero */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-4">
            From PDF to mastery in 3 steps
          </h2>
          <p className="text-ink-secondary max-w-xl mx-auto">
            No complex setup. Just upload and start learning.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map(({ step, title, desc }) => (
            <div key={step} className="relative group">
              <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-6 h-full hover:border-brand-500/25 transition-colors">
                <div className="text-5xl font-black text-[oklch(24%_0.02_265)] mb-4 group-hover:text-brand-500/30 transition-colors">
                  {step}
                </div>
                <h3 className="font-semibold text-ink-primary mb-2">{title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-4">
            Everything you need to ace your exams
          </h2>
          <p className="text-ink-secondary max-w-xl mx-auto">
            Powerful AI tools built for students, researchers, and lifelong learners.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="group bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-6 hover:border-brand-500/20 transition-all duration-200 hover:translate-y-[-2px]"
            >
              <div
                className={[
                  "w-10 h-10 rounded-[var(--radius-md)] border flex items-center justify-center mb-4",
                  iconColorMap[color],
                ].join(" ")}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-ink-primary mb-2">{title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-4">
            Loved by students worldwide
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(({ quote, author, role, avatar }) => (
            <div
              key={author}
              className="glass rounded-[var(--radius-xl)] p-6"
            >
              <p className="text-ink-secondary text-sm leading-relaxed mb-5 italic">
                "{quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-brand-300">{avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">{author}</p>
                  <p className="text-xs text-ink-muted">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="relative rounded-[var(--radius-2xl)] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-surface-50 to-surface-100" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(58%_0.24_265/0.15)_0%,transparent_60%)]" />
          <div className="relative px-8 py-16 text-center border border-brand-500/20 rounded-[var(--radius-2xl)]">
            <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-4">
              Start studying smarter today
            </h2>
            <p className="text-ink-secondary mb-8 max-w-lg mx-auto">
              Join thousands of students using AI to learn more in less time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/signup">
                <Button size="lg" className="shadow-[var(--shadow-glow)]">
                  Get started — it&apos;s free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
              {["No credit card", "3 free documents", "Cancel anytime"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-[oklch(72%_0.2_142)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
