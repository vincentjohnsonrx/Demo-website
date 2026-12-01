import {
  Pill,
  Truck,
  HeartPulse,
  Baby,
  Leaf,
  Stethoscope,
} from "lucide-react";

const SERVICES = [
  {
    icon: Pill,
    title: "Prescription Refill",
    text: "Send your prescription and we prepare it fast.",
    img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Truck,
    title: "Drug Delivery",
    text: "Same-day delivery straight to your door.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: HeartPulse,
    title: "Blood Pressure & Sugar Check",
    text: "Quick in-store health screening.",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Baby,
    title: "Baby & Mother Care",
    text: "Trusted products for mothers and infants.",
    img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Leaf,
    title: "Vitamins & Supplements",
    text: "Quality supplements for everyday wellness.",
    img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Stethoscope,
    title: "Health Consultation",
    text: "Talk to our pharmacist for guidance.",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Our Services
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Everything your family needs, in one pharmacy.
          </h2>
          <p className="mt-3 text-slate-500">
            From prescriptions to everyday wellness, Mediva Pharmacy is here for
            your community.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md">
                  <s.icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}