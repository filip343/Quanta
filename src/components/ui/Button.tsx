import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "link";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quanta/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const sizes = "h-11 px-5 text-sm rounded-full";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink-soft hover:-translate-y-0.5 shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_8px_24px_-12px_rgba(11,16,32,0.4)]",
  ghost:
    "bg-transparent text-ink border border-mist hover:border-ink/40 hover:bg-white/60",
  link:
    "h-auto px-0 rounded-none text-quanta hover:text-ink underline-offset-4 hover:underline",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  ...rest
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(base, variant !== "link" && sizes, variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
