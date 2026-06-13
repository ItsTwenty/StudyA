"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  FileText,
  CreditCard,
  LogOut,
  BookOpen,
} from "lucide-react";
import { logout } from "@/app/actions/auth";
import { Badge } from "@/components/ui/Badge";
import type { Subscription } from "@/lib/definitions";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

interface SidebarProps {
  user: { email?: string; full_name?: string };
  subscription: Subscription | null;
}

export function Sidebar({ user, subscription }: SidebarProps) {
  const pathname = usePathname();
  const isPremium = subscription?.plan === "premium";

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 flex flex-col bg-surface-200 border-r border-black/10 z-40">
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-black/10">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-brand-500 flex items-center justify-center shadow-[var(--shadow-glow)] transition-transform group-hover:scale-105">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-ink-primary tracking-tight">
            Study<span className="text-brand-400">AI</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={[
                "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-brand-500/15 text-brand-300 border border-brand-500/20"
                  : "text-ink-secondary hover:text-ink-primary hover:bg-black/[0.04]",
              ].join(" ")}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Plan Upgrade CTA */}
      {!isPremium && (
        <div className="px-3 pb-4">
          <Link
            href="/pricing"
            className="block p-3 rounded-[var(--radius-lg)] bg-gradient-to-br from-brand-500/10 to-surface-200 border border-brand-500/20 hover:border-brand-500/40 transition-colors group"
          >
            <div className="flex items-center gap-2 mb-1">
              <CreditCard className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-semibold text-brand-300">Upgrade to Pro</span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              Unlimited uploads & AI features
            </p>
          </Link>
        </div>
      )}

      {/* User info */}
      <div className="px-3 pb-4 border-t border-black/10 pt-4">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-brand-300">
              {(user.full_name || user.email || "U")[0].toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-ink-primary truncate">
              {user.full_name || user.email?.split("@")[0]}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              {isPremium ? (
                <Badge variant="premium">✨ Premium</Badge>
              ) : (
                <Badge variant="default">Free</Badge>
              )}
            </div>
          </div>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[var(--radius-md)] text-sm text-ink-muted hover:text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
