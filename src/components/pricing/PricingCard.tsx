import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Plan = {
  name: string;
  price: string;
  per?: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export function PricingCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={cn(
        "relative rounded-3xl p-8 md:p-10 transition-all",
        plan.featured
          ? "bg-ink text-paper border border-ink shadow-[0_20px_60px_-20px_rgba(11,16,32,0.4)]"
          : "bg-white border border-mist",
      )}
    >
      {plan.featured && (
        <div className="absolute -top-3 left-8 inline-flex items-center gap-1.5 rounded-full bg-photon px-3 py-1 text-xs font-medium text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          Most students pick this
        </div>
      )}

      <h3 className={cn("font-serif text-2xl font-medium", plan.featured ? "text-paper" : "text-ink")}>
        {plan.name}
      </h3>
      <p className={cn("mt-2 text-sm leading-relaxed", plan.featured ? "text-paper/70" : "text-muted")}>
        {plan.tagline}
      </p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className={cn("font-serif text-5xl md:text-6xl font-medium tracking-tight", plan.featured ? "text-paper" : "text-ink")}>
          {plan.price}
        </span>
        {plan.per && (
          <span className={cn("text-base", plan.featured ? "text-paper/70" : "text-muted")}>
            {plan.per}
          </span>
        )}
      </div>

      <div className="mt-8">
        <Button
          href="/demo"
          variant={plan.featured ? "primary" : "ghost"}
          className={cn(
            "w-full",
            plan.featured && "!bg-photon !text-ink hover:!bg-photon/90 !border-photon",
          )}
        >
          {plan.cta}
        </Button>
      </div>

      <hr className={cn("my-8", plan.featured ? "border-paper/15" : "border-mist")} />

      <ul className="space-y-3.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <svg
              viewBox="0 0 16 16"
              className={cn("mt-1 h-3.5 w-3.5 shrink-0", plan.featured ? "text-photon" : "text-quanta")}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8.5 L 6.5 12 L 13 4.5" />
            </svg>
            <span className={cn(plan.featured ? "text-paper/90" : "text-ink/85")}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
