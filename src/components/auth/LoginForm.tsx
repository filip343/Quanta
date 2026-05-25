"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { API_BASE, apiFetch } from "@/lib/api";
import { useAuth } from "@/components/auth/AuthProvider";
import { AuthField, GoogleMark, OrDivider } from "@/components/auth/AuthField";

const errorMessages: Record<string, string> = {
  oauth: "Google sign-in didn't work. Please try again.",
  oauth_no_email: "Google didn't return an email for that account.",
  oauth_not_configured: "Google sign-in isn't set up on this server.",
  email_in_use: "An account with this email already exists — log in with your password instead.",
};

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { refresh } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const bannerKey = params.get("error");
  const bannerText = bannerKey ? errorMessages[bannerKey] ?? "Something went wrong." : null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (res.status === 429) {
        setError("Too many attempts. Please wait a few minutes and try again.");
        return;
      }
      if (!res.ok) {
        setError("Wrong email or password.");
        return;
      }
      await refresh();
      router.push("/");
    } catch {
      setError("Could not reach the server. Is the backend running on port 4000?");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full">
      {bannerText && (
        <div className="mb-6 rounded-lg border border-photon/40 bg-photon/10 px-4 py-3 text-sm text-ink">
          {bannerText}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <AuthField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          required
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          required
        />
        {error && (
          <p className="text-sm text-red-700" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="h-11 w-full rounded-full bg-ink text-paper text-sm font-medium transition-all hover:bg-ink-soft disabled:opacity-50"
        >
          {submitting ? "Signing in…" : "Log in"}
        </button>
      </form>

      <OrDivider />

      <a
        href={`${API_BASE}/auth/google`}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-mist bg-white text-sm font-medium text-ink transition-colors hover:border-ink/40"
      >
        <GoogleMark />
        Continue with Google
      </a>

      <p className="mt-6 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link href="/register" className="text-quanta underline-offset-4 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
