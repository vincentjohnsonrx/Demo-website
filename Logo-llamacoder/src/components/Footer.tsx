import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer id="contact" className="bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500">
              <span className="absolute h-5 w-1.5 rounded-full bg-white" />
              <span className="absolute h-1.5 w-5 rounded-full bg-white" />
            </span>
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
          <p>
            © {new Date().getFullYear()} Mediva Pharmacy. All rights reserved.
          </p>
          <p>Licensed by Pharmacy Council of Nigeria (PCN)</p>
        </div>
      </div>
    </footer>
  );
}