import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";

const stepDiagrams = [
  // 01 Ask anything — speech bubble + photo
  (
    <svg viewBox="0 0 200 160" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="1.2" key="d1">
      <rect x="20" y="22" width="120" height="56" rx="14" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M40 78 L 32 92 L 52 78" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M36 38 H 124" strokeLinecap="round" />
      <path d="M36 50 H 100" strokeLinecap="round" strokeOpacity="0.6" />
      <path d="M36 62 H 110" strokeLinecap="round" strokeOpacity="0.6" />
      <rect x="120" y="90" width="60" height="50" rx="6" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="150" cy="115" r="10" />
      <path d="M132 132 L 144 120 L 158 130 L 168 122" />
    </svg>
  ),
  // 02 Guided reasoning — branching tree
  (
    <svg viewBox="0 0 200 160" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="1.2" key="d2">
      <circle cx="100" cy="30" r="10" />
      <path d="M100 40 L 60 75" />
      <path d="M100 40 L 140 75" />
      <circle cx="60" cy="85" r="8" strokeOpacity="0.6" />
      <circle cx="140" cy="85" r="8" />
      <path d="M140 95 L 110 130" />
      <path d="M140 95 L 170 130" />
      <circle cx="110" cy="140" r="6" strokeOpacity="0.5" />
      <circle cx="170" cy="140" r="6" />
      <text x="100" y="34" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="sans-serif">?</text>
    </svg>
  ),
  // 03 Worked example — equations on lined paper
  (
    <svg viewBox="0 0 200 160" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="1.2" key="d3">
      <rect x="20" y="22" width="160" height="116" rx="6" stroke="currentColor" strokeOpacity="0.4" />
      <path d="M20 50 H 180" strokeOpacity="0.18" />
      <path d="M20 70 H 180" strokeOpacity="0.18" />
      <path d="M20 90 H 180" strokeOpacity="0.18" />
      <path d="M20 110 H 180" strokeOpacity="0.18" />
      <path d="M30 22 V 138" strokeOpacity="0.4" />
      <text x="40" y="44" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif">v = u + at</text>
      <text x="40" y="64" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" opacity="0.7">s = ½at²</text>
      <text x="40" y="84" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" opacity="0.5">F = ma</text>
      <circle cx="160" cy="58" r="9" fill="#E8B14F" fillOpacity="0.3" stroke="none" />
    </svg>
  ),
  // 04 Practice — target rings
  (
    <svg viewBox="0 0 200 160" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="1.2" key="d4">
      <circle cx="100" cy="80" r="60" strokeOpacity="0.25" />
      <circle cx="100" cy="80" r="42" strokeOpacity="0.45" />
      <circle cx="100" cy="80" r="24" />
      <circle cx="100" cy="80" r="8" fill="currentColor" stroke="none" />
      <path d="M30 130 L 92 88" strokeLinecap="round" />
      <polygon points="92,88 86,90 90,84" fill="currentColor" stroke="none" />
    </svg>
  ),
];

export default function HowItWorks() {
  return (
    <>
      <section className="section-y pt-24 md:pt-32 pb-12">
        <div className="container-edge">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                A teaching loop —<br className="hidden md:block" />
                <em className="not-italic text-quanta"> not a search bar.</em>
              </>
            }
            lede="Every Quanta session moves through the same four steps. Skipping the first two is where most AI tools go wrong."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edge">
          <div className="space-y-24 md:space-y-32">
            {steps.map((s, i) => {
              const reversed = i % 2 === 1;
              return (
                <div
                  key={s.n}
                  className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="font-serif text-7xl md:text-8xl text-quanta/30 leading-none">
                      {s.n}
                    </div>
                    <h3 className="mt-4 font-serif text-3xl md:text-4xl font-medium tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-4 text-lg text-muted leading-relaxed max-w-md">
                      {s.body}
                    </p>
                  </div>
                  <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                    <div className="aspect-[5/4] rounded-2xl border border-mist bg-white/60 p-8 md:p-12 flex items-center justify-center text-ink">
                      {stepDiagrams[i]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-edge">
          <div className="rounded-3xl border border-ink bg-ink text-paper p-10 md:p-16">
            <Badge tone="amber" className="!bg-photon/20 !text-photon !border-photon/30 mb-5">
              The honest part
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-paper max-w-2xl">
              What Quanta <em className="not-italic text-photon">won't</em> do.
            </h2>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {[
                {
                  t: "Solve your homework for you.",
                  b: "It'll prompt, hint, and explain — but it stops short of dumping a final answer until you've shown you've engaged.",
                },
                {
                  t: "Pretend to know everything.",
                  b: "When a question is genuinely ambiguous or outside its training, it'll say so. We'd rather be useful 95% of the time than confidently wrong.",
                },
                {
                  t: "Replace a real teacher.",
                  b: "Quanta is best between classes, not instead of them. We say this loudly because some products don't.",
                },
              ].map((x) => (
                <div key={x.t}>
                  <h4 className="font-serif text-xl text-paper">{x.t}</h4>
                  <p className="mt-3 text-paper/70 leading-relaxed">{x.b}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/demo">Watch the loop in action →</Button>
            <span className="text-sm text-muted">2‑minute static walkthrough.</span>
          </div>
        </div>
      </section>
    </>
  );
}
