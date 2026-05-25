"use client";

import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { DeleteAccountForm } from "@/components/auth/DeleteAccountForm";
import { API_BASE } from "@/lib/api";

const VERIFY_ERROR_COPY: Record<string, string> = {
  verify_email_mismatch:
    "That Google account's email doesn't match this account. Try again with the matching Google account.",
  verify_google_unverified:
    "Google reports that email as unverified. Verify the address with Google first, then try again.",
  verify_google_in_use:
    "That Google account is already linked to a different account.",
  verify_oauth: "Couldn't complete the Google sign-in. Please try again.",
  verify_no_email: "Google didn't return an email address. Please try again.",
  oauth_not_configured: "Google sign-in isn't configured on this server.",
};

export function AccountView() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, loading, refresh } = useAuth();

  const verifiedFlag = params.get("verified") === "1";
  const verifyError = params.get("error");

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  useEffect(() => {
    if (verifiedFlag) refresh();
  }, [verifiedFlag, refresh]);

  const errorMessage = useMemo(
    () => (verifyError ? VERIFY_ERROR_COPY[verifyError] ?? null : null),
    [verifyError],
  );

  if (loading || !user) {
    return <div className="h-[400px]" aria-hidden />;
  }

  return (
    <div className="space-y-8">
      {verifiedFlag && user.email_verified && (
        <div
          className="rounded-2xl border border-green-200 bg-green-50/60 p-4 text-sm text-green-900"
          role="status"
        >
          Email verified via Google.
        </div>
      )}
      {errorMessage && (
        <div
          className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-900"
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      <div className="rounded-2xl border border-mist bg-white p-6">
        <h2 className="font-serif text-xl font-medium mb-4">Profile</h2>
        <dl className="grid grid-cols-[120px_1fr] gap-y-3 text-sm">
          <dt className="text-muted">Name</dt>
          <dd className="text-ink">{user.name ?? "—"}</dd>
          <dt className="text-muted">Email</dt>
          <dd className="text-ink">
            {user.email}
            {user.email_verified ? (
              <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-900">
                verified
              </span>
            ) : (
              <span className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                unverified
              </span>
            )}
          </dd>
        </dl>
      </div>

      {!user.email_verified && (
        <div className="rounded-2xl border border-mist bg-white p-6">
          <h2 className="font-serif text-xl font-medium mb-2">Verify your email</h2>
          <p className="text-sm text-muted mb-5">
            Sign in to Google with the same email address ({user.email}) to
            verify ownership. We'll also link your Google account so you can
            sign in either way next time.
          </p>
          <a
            href={`${API_BASE}/auth/google/verify`}
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink/90"
          >
            Verify with Google
          </a>
        </div>
      )}

      <div className="rounded-2xl border border-red-200 bg-red-50/40 p-6">
        <h2 className="font-serif text-xl font-medium text-red-900 mb-2">
          Danger zone
        </h2>
        <p className="text-sm text-red-900/80 mb-5">
          Your account will be scheduled for deletion and you'll be signed out.
          Sign back in within 30 days to restore it — after that, it's
          permanently removed.
        </p>
        <DeleteAccountForm />
      </div>
    </div>
  );
}
