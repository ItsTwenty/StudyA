import type { Metadata } from "next";
import { CheckCircle2, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PLANS } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { CheckoutButton } from "@/components/dashboard/CheckoutButton";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing. Start free, upgrade when you need more.",
};

export default async function PricingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthenticated = !!user;

  return (
    <div className="max-w-5xl mx-auto px-4 py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-ink-primary mb-4">
          Simple, transparent pricing
        </h1>
        <p className="text-lg text-ink-secondary max-w-xl mx-auto">
          Start for free. Upgrade when you need more power.
        </p>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Free */}
        <div className="relative bg-surface-100 border border-black/10 rounded-[var(--radius-2xl)] p-8 flex flex-col">
          <div className="mb-6">
            <Badge variant="default" className="mb-4">Free</Badge>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-4xl font-bold text-ink-primary">$0</span>
              <span className="text-ink-muted mb-1">/month</span>
            </div>
            <p className="text-sm text-ink-muted">{PLANS.free.description}</p>
          </div>

          <ul className="space-y-3 flex-1 mb-8">
            {PLANS.free.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-sm text-ink-secondary">
                <CheckCircle2 className="w-4 h-4 text-[oklch(72%_0.2_142)] shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <CheckoutButton
            priceId={null}
            isAuthenticated={isAuthenticated}
            variant="outline"
            fullWidth
          >
            Get started free
          </CheckoutButton>
        </div>

        {/* Premium */}
        <div className="relative bg-gradient-to-br from-brand-500/10 to-surface-100 border border-brand-500/30 rounded-[var(--radius-2xl)] p-8 flex flex-col shadow-[var(--shadow-glow)]">
          {/* Popular badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-semibold shadow-[var(--shadow-glow)]">
              <Zap className="w-3 h-3" />
              Most Popular
            </div>
          </div>

          <div className="mb-6">
            <Badge variant="premium" className="mb-4">✨ Premium</Badge>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-4xl font-bold text-ink-primary">${PLANS.premium.price}</span>
              <span className="text-ink-muted mb-1">/month</span>
            </div>
            <p className="text-sm text-ink-muted">{PLANS.premium.description}</p>
          </div>

          <ul className="space-y-3 flex-1 mb-8">
            {PLANS.premium.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-sm text-ink-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <CheckoutButton
            priceId={PLANS.premium.priceId}
            isAuthenticated={isAuthenticated}
            fullWidth
          >
            Start with Premium
          </CheckoutButton>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto mt-20">
        <h2 className="text-2xl font-bold text-ink-primary text-center mb-10">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel your Premium subscription anytime from your settings page. You'll keep access until the end of your billing period.",
            },
            {
              q: "What file types are supported?",
              a: "Currently we support PDF files up to 20MB. Support for Word docs and PowerPoint is coming soon.",
            },
            {
              q: "How does the AI work?",
              a: "We use Google Gemini 1.5 Flash to read and understand your documents, then generate tailored summaries, flashcards, and quiz questions.",
            },
            {
              q: "Is my data secure?",
              a: "Yes. All documents are stored in Supabase with row-level security, meaning only you can access your files.",
            },
          ].map(({ q, a }) => (
            <div
              key={q}
              className="bg-surface-100 border border-black/10 rounded-[var(--radius-lg)] p-5"
            >
              <h3 className="font-medium text-ink-primary mb-2">{q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

