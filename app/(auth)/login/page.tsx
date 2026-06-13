"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <div className="w-full max-w-sm animate-scale-in">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-ink-primary">Welcome back</h1>
        <p className="text-sm text-ink-muted mt-1">
          Sign in to your StudyAI account
        </p>
      </div>

      <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-2xl)] p-6 shadow-[var(--shadow-card)]">
        <form action={action} className="space-y-4">
          <Input
            id="email"
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            leftIcon={<Mail className="w-4 h-4" />}
            error={state?.errors?.email?.[0]}
          />

          <Input
            id="password"
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            required
            leftIcon={<Lock className="w-4 h-4" />}
            error={state?.errors?.password?.[0]}
          />

          {state?.message && (
            <div className="p-3 rounded-[var(--radius-md)] bg-danger/10 border border-danger/25 text-sm text-danger">
              {state.message}
            </div>
          )}

          <Button type="submit" fullWidth loading={pending} className="mt-2">
            Sign in
          </Button>
        </form>
      </div>

      <p className="text-center text-sm text-ink-muted mt-6">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
        >
          Sign up free
        </Link>
      </p>
    </div>
  );
}
