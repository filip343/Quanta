"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/components/auth/AuthProvider";
import { AuthField } from "@/components/auth/AuthField";

export function DeleteAccountForm() {
  const router = useRouter();
  const { user, refresh } = useAuth();
  const [confirmEmail, setConfirmEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const matches = user ? confirmEmail.trim().toLowerCase() === user.email.toLowerCase() : false;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!matches) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch("/auth/me/delete", {
        method: "POST",
      });
      if (res.status === 429) {
        setError("Too many attempts. Please wait a few minutes and try again.");
        return;
      }
      if (res.status === 401) {
        setError("You're not signed in. Please sign in and try again.");
        return;
      }
      if (!res.ok) {
        setError("Could not delete account.");
        return;
      }
      await refresh();
      router.push("/?deleted=1");
      router.refresh();
    } catch {
      setError("Could not reach the server. Is the backend running on port 4000?");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <AuthField
        id="delete-confirm-email"
        label={`Type your email (${user?.email ?? ""}) to confirm`}
        type="email"
        autoComplete="off"
        value={confirmEmail}
        onChange={setConfirmEmail}
        required
      />
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting || !matches}
        className="h-11 rounded-full bg-red-700 px-5 text-sm font-medium text-paper transition-colors hover:bg-red-800 disabled:opacity-50"
      >
        {submitting ? "Deleting…" : "Delete my account"}
      </button>
    </form>
  );
}
