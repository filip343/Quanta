import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingCard } from "@/components/pricing/PricingCard";
import { plans, compare } from "@/lib/content";

export default function PricingPage() {
  return (
    <>
      <section className="pt-24 md:pt-32 pb-12">
        <div className="container-edge">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title={
              <>
                Less than <em className="not-italic text-quanta">one tutoring hour</em>.<br />
                Every month.
              </>
            }
            lede="Free if you only need it once in a while. Plus if you'd rather not count."
          />

          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-mist bg-white p-1">
              <button className="px-4 py-1.5 rounded-full bg-ink text-paper text-sm font-medium">
                Monthly
              </button>
              <button className="px-4 py-1.5 rounded-full text-sm text-muted hover:text-ink transition-colors">
                Yearly · save 20%
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-edge">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {plans.map((p) => (
              <PricingCard key={p.name} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-edge max-w-4xl">
          <div className="mb-10">
            <div className="eyebrow mb-3">Side by side</div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight">
              What you actually get.
            </h2>
          </div>

          <div className="rounded-2xl border border-mist overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper-warm/40">
                  <th className="py-4 px-5 md:px-7 text-sm font-medium text-muted">
                    Feature
                  </th>
                  <th className="py-4 px-5 md:px-7 text-sm font-medium text-muted">
                    Free
                  </th>
                  <th className="py-4 px-5 md:px-7 text-sm font-medium text-quanta">
                    Plus
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? "bg-white" : "bg-paper-warm/20"}
                  >
                    <td className="py-4 px-5 md:px-7 text-sm font-medium">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 md:px-7 text-sm text-ink/80">
                      {row.free}
                    </td>
                    <td className="py-4 px-5 md:px-7 text-sm text-ink/90 font-medium">
                      {row.plus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 text-sm text-muted">
            Questions about billing, classroom plans, or the parent dashboard?
            Most are answered on the{" "}
            <Link href="/faq" className="text-quanta underline decoration-quanta/40 underline-offset-4 hover:decoration-quanta">
              FAQ page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
