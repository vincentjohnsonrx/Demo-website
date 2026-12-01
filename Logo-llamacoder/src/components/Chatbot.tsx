import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

type Msg = { from: "bot" | "user"; text: string };

type Step =
  | "menu"
  | "drug"
  | "name"
  | "phone"
  | "mode"
  | "address"
  | "done";

export default function Chatbot({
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

  function startFlow(kind: "Order Medicines" | "Check Availability") {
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
        <div className="fixed bottom-5 right-5 z-50 flex h-[30rem] w-80 max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Mediva Pharmacy</p>
                <p className="text-[11px] text-emerald-100">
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