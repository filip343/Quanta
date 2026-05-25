"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-mist last:border-0">
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
      >
        <span className="font-serif text-lg md:text-xl font-medium leading-snug group-hover:text-quanta transition-colors">
          {q}
        </span>
        <span
          className={cn(
            "shrink-0 mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all",
            open
              ? "bg-ink border-ink text-paper rotate-45"
              : "border-mist text-ink group-hover:border-ink/40",
          )}
        >
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M8 2 V 14" />
            <path d="M2 8 H 14" />
          </svg>
        </span>
      </button>
      <div
        id={id}
        className={cn(
          "grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="text-muted leading-relaxed max-w-2xl">{a}</p>
        </div>
      </div>
    </div>
  );
}
