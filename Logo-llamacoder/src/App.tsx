import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ShieldCheck,
  BadgeCheck,
  Truck,
  Pill,
  HeartPulse,
  Baby,
  Leaf,
  Stethoscope,
  Star,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  ChevronDown,
} from "lucide-react";

const WHATSAPP_NUMBER = "2348000000000";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ---------------------------------- Header --------------------------------- */

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-11 w-11" : "h-10 w-10";
  const bar = size === "lg" ? "h-5 w-1.5" : "h-5 w-1.5";
  const bar2 = size === "lg" ? "h-1.5 w-5" : "h-1.5 w-5";
  return (
    <span
      className={`relative flex ${box} items-center justify-center rounded-full bg-emerald-600`}
    >
      <span className={`absolute ${bar} rounded-full bg-white`} />
      <span className={`absolute ${bar2} rounded-full bg-white`} />
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Mediva Pharmacy
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={waLink("Hi Mediva Pharmacy, I want to order")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            Order on WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="rounded-md p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-emerald-600"
              >
                {n.label}
              </a>
            ))}
            <a
              href={waLink("Hi Mediva Pharmacy, I want to order")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* --------------------------------- TrustBar -------------------------------- */

function TrustBar() {
  const [imgFailed, setImgFailed] = useState(true);
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {imgFailed ? (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
            PCN
          </span>
        ) : (
          <img
            src="/pcn-logo.png"
            alt="Pharmacy Council of Nigeria"
            onError={() => setImgFailed(true)}
            className="h-10 w-auto object-contain"
          />
        )}
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
        <p className="text-center text-xs font-medium text-slate-600 sm:text-sm">
          Licensed by Pharmacy Council of Nigeria (PCN)
        </p>
      </div>
    </div>
  );
}

/* ----------------------------------- Hero ---------------------------------- */

function Hero({ onCheck }: { onCheck: () => void }) {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80"
        alt="Community pharmacy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-emerald-950/70" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <span className="rounded-full border border-emerald-300/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-100">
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
            onClick={onCheck}
            className="inline-flex items-center justify-center rounded-md border border-white/70 bg-transparent px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            Check Drug Availability
          </button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- TrustCards ------------------------------- */

const TRUST = [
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

function TrustCards() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:grid-cols-3 sm:px-6 lg:px-8">
        {TRUST.map((c) => (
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

/* --------------------------------- Services -------------------------------- */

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

function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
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

/* -------------------------------- HowItWorks ------------------------------- */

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

function HowItWorks() {
  return (
    <section className="bg-emerald-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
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

/* --------------------------------- Products -------------------------------- */

const PRODUCTS = [
  {
    name: "Paracetamol",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Vitamin C",
    img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Multivitamins",
    img: "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Blood Pressure drugs",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Diabetes care",
    img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Baby formula",
    img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
  },
];

function ProductImage({ name, img }: { name: string; img: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex w-full items-center justify-center bg-white p-4">
      <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-emerald-50 px-4 text-center text-sm font-semibold text-emerald-700">
            {name}
          </div>
        ) : (
          <img
            src={img}
            alt={name}
            loading="lazy"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Popular Products
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              Frequently requested at Mediva.
            </h2>
          </div>
          <p className="text-sm text-slate-500">Prices confirmed on WhatsApp.</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <ProductImage name={p.name} img={p.img} />
              <div className="flex flex-1 flex-col p-6 pt-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  {p.name}
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-500">
                  Genuine, quality-assured stock available in-store.
                </p>
                <a
                  href={waLink(
                    `Hi Mediva Pharmacy, I want to ask price for ${p.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Ask Price on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Testimonials ------------------------------ */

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

function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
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
                {[0, 1, 2, 3, 4].map((i) => (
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

/* ----------------------------------- FAQ ----------------------------------- */

const FAQS = [
  {
    q: "Do you deliver?",
    a: "Yes. We offer same-day delivery within the community. Delivery details are confirmed on WhatsApp.",
  },
  {
    q: "Do you accept prescriptions?",
    a: "Yes. Send a clear photo of your prescription on WhatsApp and our pharmacist will prepare it.",
  },
  {
    q: "Are your drugs genuine?",
    a: "Absolutely. We source only from verified, licensed distributors and are licensed by the Pharmacy Council of Nigeria (PCN).",
  },
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday, 8am – 9pm. Sunday, 10am – 6pm.",
  },
];

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="about" className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
            FAQ
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Questions, answered.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={f.q}
                className="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-slate-500">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer id="contact" className="bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo size="lg" />
            <span className="text-lg font-extrabold text-white">
              Mediva Pharmacy
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-emerald-100/80">
            Your trusted community pharmacy — genuine drugs, fast delivery, and
            friendly pharmacist care.
          </p>
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Contact
          </h3>
          <p className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>12 Market Road, Community Plaza, Nigeria</span>
          </p>
          <a
            href="tel:+2348000000000"
            className="flex items-center gap-3 text-emerald-100 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>+234 800 000 0000</span>
          </a>
          <a
            href={waLink("Hi Mediva Pharmacy, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-emerald-100 transition-colors hover:text-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Opening Hours
          </h3>
          <p className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Mon – Sat: 8am – 9pm</span>
          </p>
          <p className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Sunday: 10am – 6pm</span>
          </p>
        </div>
      </div>

      <div className="border-t border-emerald-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-emerald-100/70 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Mediva Pharmacy. All rights reserved.</p>
          <p>Licensed by Pharmacy Council of Nigeria (PCN)</p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------- Chatbot --------------------------------- */

type Msg = { from: "bot" | "user"; text: string };
type Step = "menu" | "drug" | "name" | "phone" | "mode" | "address" | "done";

function Chatbot({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi, welcome to Mediva Pharmacy. How can I help you?" },
  ]);
  const [step, setStep] = useState<Step>("menu");
  const [input, setInput] = useState("");
  const [data, setData] = useState({
    drug: "",
    name: "",
    phone: "",
    mode: "" as "" | "Delivery" | "Pickup",
    address: "",
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, step]);

  function push(from: Msg["from"], text: string) {
    setMessages((m) => [...m, { from, text }]);
  }

  function startFlow(kind: string) {
    push("user", kind);
    push("bot", "What medicine / drug do you need?");
    setStep("drug");
  }

  function submitInput() {
    const value = input.trim();
    if (!value) return;
    push("user", value);
    setInput("");

    if (step === "drug") {
      setData((d) => ({ ...d, drug: value }));
      push("bot", "What is your full name?");
      setStep("name");
    } else if (step === "name") {
      setData((d) => ({ ...d, name: value }));
      push("bot", "What is your phone number?");
      setStep("phone");
    } else if (step === "phone") {
      setData((d) => ({ ...d, phone: value }));
      push("bot", "Do you want Delivery or Pickup?");
      setStep("mode");
    } else if (step === "address") {
      setData((d) => ({ ...d, address: value }));
      push(
        "bot",
        `Thank you ${data.name}! Your request for ${data.drug} has been received. Our pharmacist will confirm on WhatsApp.`
      );
      setStep("done");
    }
  }

  function chooseMode(mode: "Delivery" | "Pickup") {
    push("user", mode);
    setData((d) => ({ ...d, mode }));
    if (mode === "Delivery") {
      push("bot", "Please share your delivery address.");
      setStep("address");
    } else {
      push(
        "bot",
        "Great! Come to Mediva Pharmacy for pickup. Our pharmacist will confirm on WhatsApp."
      );
      setStep("done");
    }
  }

  function reset() {
    setMessages([
      { from: "bot", text: "Hi, welcome to Mediva Pharmacy. How can I help you?" },
    ]);
    setStep("menu");
    setData({ drug: "", name: "", phone: "", mode: "", address: "" });
  }

  const finalMessage = `Hi Mediva Pharmacy, I want to order.
Medicine: ${data.drug}
Name: ${data.name}
Phone: ${data.phone}
Mode: ${data.mode}${data.address ? `\nAddress: ${data.address}` : ""}`;

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-700"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-96 w-80 max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Mediva Pharmacy</p>
                <p className="text-xs text-emerald-100">
                  Typically replies fast
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "bot"
                    ? "max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
                    : "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600 px-3 py-2 text-sm text-white shadow-sm"
                }
              >
                {m.text}
              </div>
            ))}

            {step === "menu" && (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={() => startFlow("Order Medicines")}
                  className="rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Order Medicines
                </button>
                <button
                  onClick={() => startFlow("Check Availability")}
                  className="rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Check Availability
                </button>
                <a
                  href="tel:+2348000000000"
                  className="rounded-full border border-emerald-200 bg-white px-3 py-2 text-center text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Call with Phone Number
                </a>
              </div>
            )}

            {step === "mode" && (
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => chooseMode("Delivery")}
                  className="flex-1 rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Delivery
                </button>
                <button
                  onClick={() => chooseMode("Pickup")}
                  className="flex-1 rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Pickup
                </button>
              </div>
            )}

            {step === "done" && (
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={waLink(finalMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-emerald-600 px-3 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Send to WhatsApp
                </a>
                <button
                  onClick={reset}
                  className="rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  Start over
                </button>
              </div>
            )}
          </div>

          {(step === "drug" ||
            step === "name" ||
            step === "phone" ||
            step === "address") && (
            <div className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitInput()}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-emerald-400 focus:bg-white"
              />
              <button
                onClick={submitInput}
                aria-label="Send"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* ----------------------------------- App ----------------------------------- */

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Header />
      <TrustBar />
      <main>
        <Hero onCheck={() => setChatOpen(true)} />
        <TrustCards />
        <Services />
        <HowItWorks />
        <Products />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <Chatbot open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}