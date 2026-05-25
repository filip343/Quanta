import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Sign up — Quanta",
  description: "Create your Quanta account.",
};

export default function RegisterPage() {
  return (
    <section className="pt-24 md:pt-32 pb-20">
      <div className="container-edge max-w-md">
        <div className="text-center mb-10">
          <div className="eyebrow mb-3">Get started</div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">
            Create your account
          </h1>
        </div>
        <RegisterForm />
      </div>
    </section>
  );
}
