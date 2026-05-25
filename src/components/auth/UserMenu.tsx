"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, type User } from "@/components/auth/AuthProvider";

export function UserMenu({ user }: { user: User }) {
  const router = useRouter();
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onMouseDown(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const initial = (user.name?.[0] ?? user.email[0] ?? "?").toUpperCase();
  const display = user.name ?? user.email;

  async function handleLogout() {
    await logout();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-11 items-center gap-2 rounded-full border border-mist bg-white pl-1.5 pr-4 text-sm font-medium text-ink transition-colors hover:border-ink/40"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-quanta text-paper text-sm font-semibold">
          {initial}
        </span>
        <span className="hidden lg:inline max-w-[140px] truncate">{display}</span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-mist bg-white shadow-lg"
        >
          <div className="border-b border-mist/60 px-4 py-3 text-sm text-muted truncate">
            {user.email}
          </div>
          <Link
            href="/account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block w-full px-4 py-3 text-left text-sm text-ink transition-colors hover:bg-paper-warm/40"
          >
            Account
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="block w-full px-4 py-3 text-left text-sm text-ink transition-colors hover:bg-paper-warm/40"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
