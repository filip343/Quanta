import { AccountView } from "./AccountView";

export const metadata = {
  title: "Account — Quanta",
  description: "Manage your Quanta account.",
};

export default function AccountPage() {
  return (
    <section className="pt-24 md:pt-32 pb-20">
      <div className="container-edge max-w-2xl">
        <div className="mb-10">
          <div className="eyebrow mb-3">Your account</div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">
            Account settings
          </h1>
        </div>
        <AccountView />
      </div>
    </section>
  );
}
