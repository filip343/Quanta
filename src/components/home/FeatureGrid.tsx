import { valueProps } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [
  // patient — slow waveform
  (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" key="i1">
      <path d="M2 20 Q 10 4, 20 20 T 38 20" />
      <circle cx="20" cy="20" r="1.4" fill="currentColor" />
    </svg>
  ),
  // step by step — staircase
  (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" key="i2">
      <path d="M4 34 H 12 V 26 H 20 V 18 H 28 V 10 H 36" />
      <circle cx="36" cy="10" r="2" fill="currentColor" />
    </svg>
  ),
  // always on — sun/star
  (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" key="i3">
      <circle cx="20" cy="20" r="6" fill="currentColor" fillOpacity="0.15" />
      <circle cx="20" cy="20" r="6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
        <line
          key={d}
          x1="20" y1="20" x2="20" y2="6"
          transform={`rotate(${d} 20 20)`}
          strokeDasharray="0 9 4"
        />
      ))}
    </svg>
  ),
];

export function FeatureGrid() {
  return (
    <section className="section-y">
      <div className="container-edge">
        <SectionHeading
          eyebrow="What makes Quanta different"
          title={<>Three things every <em className="not-italic text-quanta">good tutor</em> does.</>}
          lede="We didn't try to build a smarter ChatGPT. We tried to build a patient one."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {valueProps.map((v, i) => (
            <div
              key={v.title}
              className="relative group rounded-2xl border border-mist bg-white/60 p-7 lg:p-8 transition-all hover:border-ink/40 hover:bg-white hover:-translate-y-1"
            >
              <div className="absolute top-7 right-7 font-serif text-xs text-muted">
                0{i + 1}
              </div>
              <div className="text-quanta">{icons[i]}</div>
              <h3 className="mt-6 text-2xl font-medium">{v.title}.</h3>
              <p className="mt-3 text-muted leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
