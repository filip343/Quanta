import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TopicCard } from "@/components/topics/TopicCard";
import { topics } from "@/lib/content";

export default function TopicsPage() {
  const total = topics.reduce((sum, t) => sum + t.concepts, 0);
  return (
    <>
      <section className="pt-24 md:pt-32 pb-12">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Curriculum"
            title={
              <>
                The whole of <em className="not-italic text-quanta">high‑school physics</em>, mapped.
              </>
            }
            lede={`${total}+ concepts across five core areas. Every problem you'll meet from year 10 through AP, IB, and A‑Level finals has a home here.`}
          />
        </div>
      </section>

      <section className="pb-16">
        <div className="container-edge">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {topics.map((t, i) => (
              <TopicCard key={t.slug} topic={t} featured={i === topics.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-edge">
          <div className="rounded-3xl bg-paper-warm/60 border border-mist p-10 md:p-16 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="max-w-xl">
              <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
                Not seeing your topic?
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                Mathematical methods, lab analysis, exam technique — Quanta handles
                them too. The five above are just where most students start.
              </p>
            </div>
            <Button href="/demo">Try it →</Button>
          </div>
        </div>
      </section>
    </>
  );
}
