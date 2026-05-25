import type { Topic } from "@/lib/content";

const tints: Record<string, string> = {
  mechanics: "from-quanta/15 to-transparent",
  "waves-optics": "from-photon/20 to-transparent",
  "electricity-magnetism": "from-quanta/12 to-transparent",
  thermodynamics: "from-photon/15 to-transparent",
  "modern-physics": "from-ink/10 to-transparent",
};

export function TopicCard({ topic, featured = false }: { topic: Topic; featured?: boolean }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-mist bg-white/60 p-8 transition-all hover:border-ink/40 hover:bg-white hover:-translate-y-1 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div
        className={`absolute -top-24 -right-16 h-64 w-64 rounded-full opacity-70 bg-gradient-to-br ${tints[topic.slug] ?? ""} blur-2xl pointer-events-none`}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {String(topic.concepts).padStart(2, "0")} concepts
            </div>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl font-medium tracking-tight">
              {topic.title}
            </h3>
          </div>
          <div className="shrink-0 inline-flex h-12 px-4 items-center rounded-full bg-ink text-paper font-mono text-sm tracking-tight">
            {topic.symbol}
          </div>
        </div>

        <p className="mt-5 text-muted max-w-md leading-relaxed">{topic.blurb}</p>

        <ul className={`mt-7 grid gap-y-2 gap-x-6 ${featured ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {topic.subtopics.map((s) => (
            <li key={s} className="flex items-center gap-2.5 text-sm text-ink/80">
              <span className="h-1.5 w-1.5 rounded-full bg-quanta" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
