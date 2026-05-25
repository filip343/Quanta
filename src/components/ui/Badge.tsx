import { cn } from "@/lib/cn";

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "indigo" | "amber" | "ink";
  className?: string;
}) {
  const tones = {
    default: "bg-paper-warm text-ink border-mist",
    indigo: "bg-quanta-soft text-quanta border-quanta/20",
    amber: "bg-photon/10 text-ink border-photon/40",
    ink: "bg-ink text-paper border-ink",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
