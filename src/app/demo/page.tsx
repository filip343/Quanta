import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChatTranscript } from "@/components/demo/ChatTranscript";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function DemoPage() {
  return (
    <>
      <section className="pt-24 md:pt-32 pb-10">
        <div className="container-edge">
          <SectionHeading
            eyebrow="A sample session"
            title={
              <>
                A real problem,<br className="hidden sm:block" />
                <em className="not-italic text-quanta"> solved together.</em>
              </>
            }
            lede="Below is an unedited transcript of a Quanta session. Notice what it doesn't do — hand over the answer."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edge grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-mist bg-paper-warm/40 p-7">
              <Badge tone="amber" className="mb-4">Problem · Projectile motion</Badge>
              <h3 className="font-serif text-xl font-medium leading-snug">
                A ball is thrown from a cliff. Where does it land?
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Initial speed 20 m/s, angle 30° above horizontal, launch height
                15 m. The kind of problem every IB Physics student has stared at
                a little too long.
              </p>
              <hr className="my-6 border-mist" />
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Topic</dt>
                  <dd className="font-medium">Mechanics</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Concept</dt>
                  <dd className="font-medium">2D kinematics</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Length</dt>
                  <dd className="font-medium">8 turns · ~3 min</dd>
                </div>
              </dl>
            </div>

            <p className="mt-4 text-xs text-muted leading-relaxed px-1">
              This page renders a static preview. The live app responds in real
              time and adapts to how the student answers.
            </p>
          </aside>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-mist bg-white/40 p-5 sm:p-8">
              <div className="flex items-center justify-between text-xs text-muted mb-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Tutor session · Quanta
                </div>
                <span>Tue, 9:42 PM</span>
              </div>
              <ChatTranscript />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/pricing">Get unlimited sessions →</Button>
              <Button href="/how-it-works" variant="ghost">See the teaching loop</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
