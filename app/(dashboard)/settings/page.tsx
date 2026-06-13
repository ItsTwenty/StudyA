import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/lib/stripe";
import { User, CreditCard, Shield, ExternalLink, CheckCircle2 } from "lucide-react";
import type { Subscription } from "@/lib/definitions";
import { ManageBillingButton } from "@/components/dashboard/ManageBillingButton";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .single();

  const sub = subscription as Subscription | null;
  const isPremium = sub?.plan === "premium";
  const periodEnd = sub?.current_period_end
    ? new Date(sub.current_period_end).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-ink-primary mb-8">Settings</h1>

      {/* Account */}
      <section className="mb-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted uppercase tracking-wider mb-3">
          <User className="w-4 h-4" />
          Account
        </h2>
        <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] divide-y divide-black/5">
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Full name</p>
              <p className="text-sm font-medium text-ink-primary">
                {user.user_metadata?.full_name || "—"}
              </p>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Email address</p>
              <p className="text-sm font-medium text-ink-primary">{user.email}</p>
            </div>
            <Badge variant="success">Verified</Badge>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted mb-0.5">Member since</p>
              <p className="text-sm font-medium text-ink-primary">
                {new Date(user.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section className="mb-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted uppercase tracking-wider mb-3">
          <CreditCard className="w-4 h-4" />
          Subscription
        </h2>
        <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-ink-primary">
                  {isPremium ? "Premium Plan" : "Free Plan"}
                </span>
                {isPremium ? (
                  <Badge variant="premium">✨ Premium</Badge>
                ) : (
                  <Badge variant="default">Free</Badge>
                )}
              </div>
              {isPremium && periodEnd && (
                <p className="text-xs text-ink-muted">
                  Renews {periodEnd}
                </p>
              )}
              {!isPremium && (
                <p className="text-xs text-ink-muted">
                  {PLANS.free.limit} documents included
                </p>
              )}
            </div>
            {isPremium ? (
              <ManageBillingButton />
            ) : (
              <Link href="/pricing">
                <Button size="sm" className="shrink-0">
                  Upgrade to Premium
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </Link>
            )}
          </div>

          {/* Feature list */}
          <div className="pt-4 border-t border-black/5">
            <p className="text-xs font-medium text-ink-muted mb-2">
              {isPremium ? "Your Premium features" : "Upgrade to unlock"}
            </p>
            <ul className="space-y-2">
              {PLANS.premium.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-ink-secondary">
                  <CheckCircle2
                    className={[
                      "w-3.5 h-3.5 shrink-0",
                      isPremium ? "text-[oklch(72%_0.2_142)]" : "text-ink-muted",
                    ].join(" ")}
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section>
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted uppercase tracking-wider mb-3">
          <Shield className="w-4 h-4" />
          Account actions
        </h2>
        <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-xl)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-ink-primary">Sign out</p>
              <p className="text-xs text-ink-muted">Sign out of your account on this device</p>
            </div>
            <form action={logout}>
              <Button type="submit" variant="secondary" size="sm">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
