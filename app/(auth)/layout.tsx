import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-brand-500/6 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[15%] w-[400px] h-[400px] rounded-full bg-[oklch(67%_0.2_300/0.04)] blur-[100px]" />
      </div>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 mb-8 group">
        <div className="w-8 h-8 rounded-[var(--radius-md)] bg-brand-500 flex items-center justify-center shadow-[var(--shadow-glow)] transition-transform group-hover:scale-105">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="font-semibold text-ink-primary text-xl tracking-tight">
          Study<span className="text-brand-400">AI</span>
        </span>
      </Link>

      {children}
    </div>
  );
}
