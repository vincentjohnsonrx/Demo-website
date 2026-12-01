import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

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

type Product = (typeof PRODUCTS)[number];

function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex w-full items-center justify-center bg-white p-4">
      <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-emerald-50 text-sm font-semibold text-emerald-700">
            {product.name}
          </div>
        ) : (
          <img
            src={product.img}
            alt={product.name}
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

export default function Products() {
  return (
    <section id="products" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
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
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <ProductImage product={p} />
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