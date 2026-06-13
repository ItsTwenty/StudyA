"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signup } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <div className="w-full max-w-sm animate-scale-in">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-ink-primary">Create your account</h1>
        <p className="text-sm text-ink-muted mt-1">
          Start studying smarter with AI — free forever
        </p>
      </div>

      <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-2xl)] p-6 shadow-[var(--shadow-card)]">
        <form action={action} className="space-y-4">
          <Input
            id="full_name"
            label="Full name"
            name="full_name"
            type="text"
            placeholder="Jane Smith"
            autoComplete="name"
            required
            leftIcon={<User className="w-4 h-4" />}
            error={state?.errors?.full_name?.[0]}
          />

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
            placeholder="Min. 8 characters"
            autoComplete="new-password"
            required
            leftIcon={<Lock className="w-4 h-4" />}
            error={state?.errors?.password?.[0]}
            hint="Must contain letters, numbers, and be 8+ characters"
          />

          {state?.message && (
            <div className="p-3 rounded-[var(--radius-md)] bg-danger/10 border border-danger/25 text-sm text-danger">
              {state.message}
            </div>
          )}

          <Button type="submit" fullWidth loading={pending} className="mt-2">
            Create account
          </Button>
        </form>

        <p className="text-center text-xs text-ink-muted mt-4">
          By signing up, you agree to our{" "}
          <Link href="#" className="text-ink-muted hover:text-ink-secondary">Terms</Link>{" "}
          and{" "}
          <Link href="#" className="text-ink-muted hover:text-ink-secondary">Privacy Policy</Link>
        </p>
      </div>

      <p className="text-center text-sm text-ink-muted mt-6">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
