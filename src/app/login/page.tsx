import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Log in — Quanta",
  description: "Log in to your Quanta account.",
};

export default function LoginPage() {
  return (
    <section className="pt-24 md:pt-32 pb-20">
      <div className="container-edge max-w-md">
        <div className="text-center mb-10">
          <div className="eyebrow mb-3">Welcome back</div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">
            Log in
          </h1>
        </div>
        <Suspense fallback={<div className="h-[420px]" aria-hidden />}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
