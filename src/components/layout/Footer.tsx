import Link from "next/link";
import { nav } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-mist bg-paper-warm/40 mt-24">
      <div className="container-edge py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" className="h-7 w-7 text-quanta" aria-hidden>
                <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <ellipse cx="16" cy="16" rx="14" ry="6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                <circle cx="16" cy="16" r="3" fill="currentColor" />
              </svg>
              <span className="font-serif text-xl font-medium tracking-tight">
                Quanta
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted leading-relaxed">
              A patient AI tutor for high‑school physics. Built so students do
              the thinking, and Quanta does the teaching.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-4">
              Product
            </h4>
            <ul className="space-y-3 text-sm">
              {nav.primary.slice(0, 4).map((l) => (
                <li key={l.href}>
                  <Link className="text-ink/80 hover:text-ink" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link className="text-ink/80 hover:text-ink" href="/about">About</Link></li>
              <li><Link className="text-ink/80 hover:text-ink" href="/faq">FAQ</Link></li>
              <li><Link className="text-ink/80 hover:text-ink" href="/pricing">Pricing</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-4">
              Reach us
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a className="text-ink/80 hover:text-ink" href="mailto:hello@quanta.example">hello@quanta.example</a></li>
              <li><span className="text-muted">Stockholm · Remote</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-mist flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted">
          <span>© {new Date().getFullYear()} Quanta. Built for students, not search engines.</span>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-ink">Privacy</Link>
            <Link href="/about" className="hover:text-ink">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
