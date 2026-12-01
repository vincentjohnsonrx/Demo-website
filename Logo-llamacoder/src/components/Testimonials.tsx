import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Adaeze O.",
    text: "Mediva delivered my mum's blood pressure drugs the same day. Very reliable.",
    img: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Ibrahim S.",
    text: "I just sent my prescription on WhatsApp and it was ready. Genuine drugs.",
    img: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Grace T.",
    text: "Friendly pharmacist and fair prices. My family's go-to pharmacy now.",
    img: "https://i.pravatar.cc/100?img=32",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Testimonials
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Trusted by our community.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-600">"{r.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={r.img}
                  alt={r.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-100"
                />
                <span className="text-sm font-semibold text-slate-900">
                  {r.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}