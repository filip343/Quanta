"use client";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthProvider";
import { UserMenu } from "@/components/auth/UserMenu";

export function NavAuthSlot({ layout = "desktop" }: { layout?: "desktop" | "mobile" }) {
  const { user, loading } = useAuth();

  if (layout === "mobile") {
    if (loading) {
      return <div className="h-11 w-full animate-pulse rounded-full bg-mist/40" aria-hidden />;
    }
    if (user) {
      return <UserMenu user={user} />;
    }
    return (
      <div className="grid grid-cols-2 gap-3">
        <Button href="/login" variant="ghost" className="w-full">
          Log in
        </Button>
        <Button href="/register" variant="primary" className="w-full">
          Sign up
        </Button>
      </div>
    );
  }

  if (loading) {
    return <div className="h-11 w-44" aria-hidden />;
  }
  if (user) {
    return <UserMenu user={user} />;
  }
  return (
    <div className="flex items-center gap-2">
      <Button href="/login" variant="ghost">
        Log in
      </Button>
      <Button href="/register" variant="primary">
        Sign up
      </Button>
    </div>
  );
}
