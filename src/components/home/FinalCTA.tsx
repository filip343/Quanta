import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="section-y">
      <div className="container-edge">
        <div className="relative overflow-hidden rounded-3xl border border-mist bg-white p-10 md:p-16">
          <div
            className="absolute -top-32 -right-32 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #4F46E5, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #E8B14F, transparent 70%)" }}
          />

          <div className="relative max-w-2xl">
            <div className="eyebrow mb-4">Ready when you are</div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight">
              Bring a problem. Leave with a method.
            </h2>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              Try Quanta with the next physics problem you can't crack. It's free,
              it works on your phone, and it won't tell you the answer until you've
              done the thinking.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/demo">Try a sample session</Button>
              <Button href="/pricing" variant="ghost">See pricing</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
