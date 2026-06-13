import { type HTMLAttributes } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "brand" | "premium";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-surface-200 text-ink-secondary border border-black/10",
  success:
    "bg-[oklch(72%_0.2_142/0.12)] text-[oklch(72%_0.2_142)] border border-[oklch(72%_0.2_142/0.2)]",
  warning:
    "bg-[oklch(80%_0.18_75/0.12)] text-[oklch(80%_0.18_75)] border border-[oklch(80%_0.18_75/0.2)]",
  danger:
    "bg-[oklch(65%_0.22_25/0.12)] text-[oklch(65%_0.22_25)] border border-[oklch(65%_0.22_25/0.2)]",
  brand:
    "bg-brand-500/15 text-brand-300 border border-brand-500/25",
  premium:
    "bg-gradient-to-r from-[oklch(80%_0.18_75/0.15)] to-[oklch(72%_0.2_142/0.15)] text-[oklch(80%_0.18_75)] border border-[oklch(80%_0.18_75/0.25)]",
};

export function Badge({ variant = "default", children, className = "", ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        variantClasses[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
