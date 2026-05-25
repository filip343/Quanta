"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { NavAuthSlot } from "@/components/auth/NavAuthSlot";

function Wordmark() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 text-quanta transition-transform duration-500 group-hover:rotate-180"
        aria-hidden
      >
        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <ellipse cx="16" cy="16" rx="14" ry="6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
        <circle cx="30" cy="16" r="1.6" fill="currentColor" />
      </svg>
      <span className="font-serif text-xl font-medium tracking-tight">
        Quanta
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "backdrop-blur-md bg-paper/80 border-b border-mist/60"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="container-edge flex h-16 md:h-20 items-center justify-between">
        <Wordmark />

        <nav className="hidden md:flex items-center gap-7">
          {nav.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm transition-colors",
                pathname === item.href
                  ? "text-ink font-medium"
                  : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button href="/demo" variant="ghost">
            Try the demo
          </Button>
          <NavAuthSlot layout="desktop" />
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-mist text-ink"
        >
          <span className="sr-only">Menu</span>
          <div className="relative h-3.5 w-4">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-300",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1/2 h-px w-full bg-ink transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 bottom-0 h-px w-full bg-ink transition-transform duration-300",
                open && "-translate-y-[6px] -rotate-45",
              )}
            />
          </div>
        </button>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 bg-paper border-b border-mist",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="container-edge flex flex-col gap-1 py-6">
          {nav.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "py-3 text-lg border-b border-mist/60 last:border-0",
                pathname === item.href ? "text-ink font-medium" : "text-ink/80",
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-5 space-y-3">
            <Button href="/demo" variant="ghost" className="w-full">
              Try the demo
            </Button>
            <NavAuthSlot layout="mobile" />
          </div>
        </nav>
      </div>
    </header>
  );
}
