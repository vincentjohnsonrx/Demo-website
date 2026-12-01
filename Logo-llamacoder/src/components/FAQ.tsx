import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

export default function FAQ() {
  return (
    <section id="about" className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            FAQ
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Questions, answered.
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm"
            >
              <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-slate-500">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}