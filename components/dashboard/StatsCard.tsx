interface StatsCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  description?: string;
  accent?: "brand" | "success" | "warning";
}

const accentClasses = {
  brand: "bg-brand-500/10 border-brand-500/20 text-brand-400",
  success: "bg-[oklch(72%_0.2_142/0.1)] border-[oklch(72%_0.2_142/0.2)] text-[oklch(72%_0.2_142)]",
  warning: "bg-[oklch(80%_0.18_75/0.1)] border-[oklch(80%_0.18_75/0.2)] text-[oklch(80%_0.18_75)]",
};

export function StatsCard({ label, value, icon, description, accent = "brand" }: StatsCardProps) {
  return (
    <div className="bg-surface-100 border border-black/10 rounded-[var(--radius-lg)] p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-ink-muted font-medium">{label}</span>
        <div
          className={[
            "w-8 h-8 rounded-[var(--radius-md)] border flex items-center justify-center",
            accentClasses[accent],
          ].join(" ")}
        >
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-ink-primary tracking-tight">{value}</p>
      {description && (
        <p className="text-xs text-ink-muted mt-1">{description}</p>
      )}
    </div>
  );
}
