import { waLink } from "@/lib/whatsapp";

export default function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80"
        alt="Community pharmacy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-emerald-950/70" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <span className="rounded-full border border-emerald-300/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
          Mediva Community Pharmacy
        </span>

        <h1 className="mt-6 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
          Your Trusted Community Pharmacy — Genuine Drugs, Fast Delivery.
        </h1>

        <p className="mt-5 max-w-2xl text-base text-emerald-50/90 sm:text-lg">
          Order your medicines on WhatsApp in 2 minutes. Genuine drugs. We
          deliver to your door.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={waLink("Hi Mediva Pharmacy, I want to order")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-7 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-emerald-400"
          >
            Order on WhatsApp
          </a>
          <button
            onClick={onOrder}
            className="inline-flex items-center justify-center rounded-md border border-white/70 bg-transparent px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            Check Drug Availability
          </button>
        </div>
      </div>
    </section>
  );
}