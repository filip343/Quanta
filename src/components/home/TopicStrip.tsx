import Link from "next/link";
import { topics } from "@/lib/content";

export function TopicStrip() {
  return (
    <section className="section-y">
      <div className="container-edge">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <div className="eyebrow mb-3">Coverage</div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight">
              Every topic on the high‑school syllabus.
            </h2>
          </div>
          <Link
            href="/topics"
            className="text-sm text-quanta underline decoration-quanta/40 underline-offset-4 hover:decoration-quanta"
          >
            Explore the curriculum →
          </Link>
        </div>

        <div className="flex flex-wrap gap-3">
          {topics.map((t) => (
            <Link
              key={t.slug}
              href={`/topics`}
              className="group flex items-center gap-3 rounded-full border border-mist bg-white/60 pl-2 pr-5 py-2 hover:border-ink/40 hover:bg-white transition-all hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center justify-center h-8 px-3 rounded-full bg-ink text-paper font-mono text-xs tracking-tight">
                {t.symbol}
              </span>
              <span className="font-medium">{t.title}</span>
              <span className="text-xs text-muted group-hover:text-ink/70">
                {t.concepts} concepts
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
