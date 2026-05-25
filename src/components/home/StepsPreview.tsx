import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";

export function StepsPreview() {
  const preview = steps.slice(0, 3);
  return (
    <section className="section-y bg-ink text-paper relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-edge relative">
        <div className="max-w-2xl">
          <div className="eyebrow mb-4 !text-photon">How a session feels</div>
          <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-paper">
            Not an answer machine. A <em className="not-italic text-photon">thinking partner.</em>
          </h2>
          <p className="mt-5 text-lg text-paper/70 leading-relaxed">
            Every Quanta session follows the same loop a great teacher would —
            built to leave the student with the method, not just the result.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-px bg-paper/10 rounded-2xl overflow-hidden">
          {preview.map((s) => (
            <div key={s.n} className="bg-ink p-8 lg:p-10 relative">
              <div className="font-serif text-5xl text-photon/80">{s.n}</div>
              <h3 className="mt-6 text-2xl font-medium text-paper">{s.title}</h3>
              <p className="mt-3 text-paper/70 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/how-it-works" variant="ghost" className="!bg-transparent !border-paper/30 !text-paper hover:!bg-paper/10">
            See the full loop →
          </Button>
          <span className="text-paper/60 text-sm">There's a fourth step. It's the one that makes it stick.</span>
        </div>
      </div>
    </section>
  );
}
