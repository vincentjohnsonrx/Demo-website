const STEPS = [
  {
    n: "1",
    title: "Send your request",
    text: "Send your prescription or drug name on WhatsApp.",
  },
  {
    n: "2",
    title: "We confirm",
    text: "We confirm price and availability right away.",
  },
  {
    n: "3",
    title: "We deliver",
    text: "We deliver to your door and you pay on delivery.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-emerald-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            How It Works
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
            Ordering is simple and fast.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-emerald-800/60 bg-emerald-900/40 p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-1 text-sm text-emerald-100/80">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}