import { Button } from "@/components/ui/Button";
import { team } from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <section className="pt-24 md:pt-32 pb-12">
        <div className="container-edge max-w-3xl">
          <div className="eyebrow mb-5">About</div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight font-medium">
            We're building the tutor we needed
            <em className="not-italic text-quanta"> at 16</em>.
          </h1>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-edge max-w-2xl prose-quanta">
          <p>
            Most of us learned physics late at night, the evening before a test,
            with a textbook we didn't quite trust and a search engine that
            confidently lied to us. Quanta exists because that experience
            shouldn't be the norm.
          </p>
          <p>
            We started in 2024 with a stubborn idea: an AI tutor only earns the
            name <em>tutor</em> if it teaches. Not <em>generates</em>, not{" "}
            <em>solves</em> — <em>teaches</em>. The difference shows up in the
            small choices: asking before answering, pausing for the student to
            try, refusing to skip the conceptual step even when the algebra is
            easy.
          </p>
          <p>
            Quanta is built by a small team of physics teachers, learning
            scientists, and engineers — distributed across Stockholm, Seoul, and
            Bangalore. We work closely with classrooms in three countries.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-edge">
          <figure className="max-w-4xl mx-auto text-center">
            <svg className="mx-auto h-10 w-10 text-quanta/40 mb-6" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
              <path d="M11 8 C 4 14, 4 22, 9 25 L 9 19 C 6 17, 7 13, 11 11 Z M 23 8 C 16 14, 16 22, 21 25 L 21 19 C 18 17, 19 13, 23 11 Z" />
            </svg>
            <blockquote className="font-serif text-3xl md:text-5xl leading-[1.15] tracking-tight font-medium">
              We're not trying to replace the teacher in front of the room.
              We're trying to <em className="not-italic text-quanta">replace the empty seat at 10pm</em> when the student is alone with a problem.
            </blockquote>
            <figcaption className="mt-8 text-sm text-muted">
              — Maya Lindqvist, co‑founder
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edge max-w-5xl">
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight mb-10">
            The three of us, for now.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((m, i) => (
              <article
                key={m.name}
                className="rounded-2xl border border-mist bg-white/60 p-7 hover:bg-white transition-colors"
              >
                <div
                  className="h-16 w-16 rounded-full mb-5"
                  style={{
                    background: [
                      "linear-gradient(135deg, #4F46E5, #0B1020)",
                      "linear-gradient(135deg, #E8B14F, #4F46E5)",
                      "linear-gradient(135deg, #0B1020, #E8B14F)",
                    ][i % 3],
                  }}
                />
                <h3 className="font-serif text-xl font-medium">{m.name}</h3>
                <p className="text-quanta text-sm mt-1">{m.role}</p>
                <p className="mt-4 text-muted text-sm leading-relaxed">{m.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-edge max-w-3xl">
          <div className="border-t border-mist pt-12">
            <div className="eyebrow mb-3">Get in touch</div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight">
              Teaching with Quanta?<br />
              <span className="text-muted">Tell us what's working.</span>
            </h2>
            <p className="mt-5 text-muted max-w-xl leading-relaxed">
              We're piloting classroom partnerships for the 2026–27 school year.
              If you teach physics — or know someone who does — we'd love to talk.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="mailto:hello@quanta.example">Email us</Button>
              <Button href="/demo" variant="ghost">Try the demo first</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
