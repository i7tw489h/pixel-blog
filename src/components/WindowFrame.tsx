import { cn } from "@/lib/cn";

export function WindowFrame({
  title,
  children,
  className,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-cardBorder bg-card shadow-[0_22px_80px_rgba(0,0,0,0.10)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-cardBorder px-6 py-4 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-300" />
          <span className="h-3 w-3 rounded-full bg-amber-300" />
          <span className="h-3 w-3 rounded-full bg-emerald-300" />
        </div>
        {title ? <div className="pixel text-xs text-ink/60">{title}</div> : <div />}
      </div>
      {children}
    </div>
  );
}

