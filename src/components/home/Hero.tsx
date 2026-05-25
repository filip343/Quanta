import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { OrbitHero } from "@/components/motifs/OrbitHero";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 pb-20 md:pb-28">
      <div
        className="absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(79,70,229,0.10), transparent 50%), radial-gradient(circle at 90% 20%, rgba(232,177,79,0.10), transparent 45%)",
        }}
      />
      <div className="container-edge grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <Badge tone="indigo" className="mb-6">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-quanta" />
            New · built for the 2026 school year
          </Badge>

          <h1 className="font-serif text-[2.75rem] xs:text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.025em] font-medium">
            Physics, <em className="not-italic text-quanta">finally</em>
            <br className="hidden sm:block" /> clicks.
          </h1>

          <p className="mt-6 max-w-xl text-lg sm:text-xl text-muted leading-relaxed">
            Quanta is an AI tutor that walks high‑school students through physics
            problems the way a great teacher does — patiently, one step at a time,
            never just handing over the answer.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/demo">See a session →</Button>
            <Button href="/pricing" variant="ghost">
              Plans from $0
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-sm text-muted">
            <div className="flex -space-x-2">
              {["#4F46E5", "#E8B14F", "#0B1020"].map((c, i) => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-paper"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span>
              Built with{" "}
              <Link href="/about" className="text-ink underline decoration-mist underline-offset-4 hover:decoration-quanta">
                physics teachers
              </Link>{" "}
              from three continents.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 animate-fade-up [animation-delay:120ms]">
          <OrbitHero />
        </div>
      </div>
    </section>
  );
}
