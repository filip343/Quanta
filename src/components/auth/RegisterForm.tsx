"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { API_BASE, apiFetch } from "@/lib/api";
import { useAuth } from "@/components/auth/AuthProvider";
import { AuthField, GoogleMark, OrDivider } from "@/components/auth/AuthField";

export function RegisterForm() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          name: name.trim() || undefined,
        }),
      });
      if (res.status === 409) {
        setError("An account with that email already exists.");
        return;
      }
      if (res.status === 429) {
        setError("Too many sign-ups from this network. Please wait a while.");
        return;
      }
      if (res.status === 400) {
        setError("Please check your email and password.");
        return;
      }
      if (!res.ok) {
        setError("Sign-up failed. Please try again.");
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
      <form onSubmit={onSubmit} className="space-y-4">
        <AuthField
          id="name"
          label="Name (optional)"
          type="text"
          autoComplete="name"
          value={name}
          onChange={setName}
        />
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
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          required
          minLength={8}
        />
        <p className="text-xs text-muted">At least 8 characters.</p>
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
          {submitting ? "Creating account…" : "Create account"}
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
        Already have an account?{" "}
        <Link href="/login" className="text-quanta underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
