import { BadgeCheck, ShieldCheck, Truck } from "lucide-react";

const CARDS = [
  {
    icon: BadgeCheck,
    title: "100% Genuine Drugs",
    text: "Sourced only from verified, licensed distributors.",
  },
  {
    icon: ShieldCheck,
    title: "PCN Licensed Pharmacy",
    text: "Fully registered and regulated by the PCN.",
  },
  {
    icon: Truck,
    title: "Same-Day Delivery",
    text: "Fast doorstep delivery within the community.",
  },
];

export default function TrustCards() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:grid-cols-3 sm:px-6 lg:px-8">
        {CARDS.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <c.icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {c.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}