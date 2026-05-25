import { cn } from "@/lib/cn";

export function OrbitHero({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full max-w-[520px] mx-auto",
        className,
      )}
      aria-hidden
    >
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(79,70,229,0.18), rgba(232,177,79,0.06) 40%, transparent 70%)",
        }}
      />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#4F46E5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B1020" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="200" r="80" fill="url(#core)" />
        <circle cx="200" cy="200" r="14" fill="#0B1020" />
        <circle cx="200" cy="200" r="6" fill="#E8B14F" />
      </svg>

      <div className="absolute inset-0 [transform-origin:center]" style={{ animation: "orbit-spin 28s linear infinite" }}>
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <ellipse
            cx="200" cy="200" rx="180" ry="76"
            fill="none" stroke="url(#orbit-stroke)" strokeWidth="1.2" strokeDasharray="2 5"
          />
          <circle cx="380" cy="200" r="6" fill="#4F46E5" />
        </svg>
      </div>

      <div className="absolute inset-0 [transform-origin:center] rotate-[35deg]" style={{ animation: "orbit-spin-reverse 18s linear infinite" }}>
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <ellipse
            cx="200" cy="200" rx="150" ry="58"
            fill="none" stroke="#0B1020" strokeOpacity="0.18" strokeWidth="1"
          />
          <circle cx="350" cy="200" r="4.5" fill="#0B1020" />
          <circle cx="50" cy="200" r="3" fill="#E8B14F" />
        </svg>
      </div>

      <div className="absolute inset-0 [transform-origin:center] -rotate-[28deg]" style={{ animation: "orbit-spin 38s linear infinite" }}>
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <ellipse
            cx="200" cy="200" rx="115" ry="40"
            fill="none" stroke="#4F46E5" strokeOpacity="0.35" strokeWidth="1"
          />
          <circle cx="315" cy="200" r="3.5" fill="#4F46E5" />
        </svg>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[
          { top: "12%", left: "78%", size: 3, delay: "0s" },
          { top: "70%", left: "18%", size: 2, delay: "0.6s" },
          { top: "30%", left: "8%", size: 2.5, delay: "1.2s" },
          { top: "82%", left: "72%", size: 2, delay: "0.3s" },
        ].map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-ink"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `pulse-soft 3s ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
