import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FAQItem } from "@/components/faq/FAQItem";
import { faqs } from "@/lib/content";

export default function FAQPage() {
  return (
    <>
      <section className="pt-24 md:pt-32 pb-12">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                Most asked, <em className="not-italic text-quanta">honestly answered.</em>
              </>
            }
            lede="If you can't find what you're looking for, write to us — we read every email."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edge max-w-3xl">
          <div className="space-y-14">
            {faqs.map((group) => (
              <div key={group.group}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    {group.group}
                  </span>
                  <span className="flex-1 h-px bg-mist" />
                </div>
                {group.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-edge max-w-3xl">
          <div className="rounded-2xl border border-mist bg-paper-warm/40 p-8 md:p-10 text-center">
            <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
              Still curious?
            </h3>
            <p className="mt-3 text-muted max-w-md mx-auto">
              The fastest way to understand Quanta is to watch a session unfold.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button href="/demo">See a session</Button>
              <Button href="mailto:hello@quanta.example" variant="ghost">
                Email us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
