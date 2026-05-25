export function TrustBand() {
  const programs = ["AP Physics", "IB Physics", "A‑Level Physics", "OCR", "AQA", "NGSS"];
  return (
    <section className="border-y border-mist bg-paper-warm/40">
      <div className="container-edge py-10">
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <p className="text-sm text-muted shrink-0 max-w-[180px]">
            Aligned with the syllabuses students actually sit:
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {programs.map((p) => (
              <span
                key={p}
                className="font-serif text-lg text-ink/70 hover:text-ink transition-colors"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
