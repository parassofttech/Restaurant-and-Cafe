import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame } from "lucide-react";

const SIGNATURES = [
  {
    id: "hearth-flatbread",
    code: "01",
    tag: "Wood-Fired",
    title: "Charred Heirloom & Burrata Pie",
    pairing: "Paired with Smoked Chili Honey",
    price: "₹580",
    veg: true,
    featured: true,
    description:
      "Blistered 72-hour dough, slow-roasted cherry tomatoes, torn burrata, and wild basil oil straight off the stone deck.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "reserve-pour",
    code: "02",
    tag: "Roastery",
    title: "Slow-Extracted Cortado Flight",
    pairing: "Double Ristretto & Jaggery Cream",
    price: "₹310",
    veg: true,
    featured: false,
    description:
      "Balanced cocoa depth, velvety micro-foam, and a warm caramelized finish poured in small lots.",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ember-roast",
    code: "03",
    tag: "Kitchen Craft",
    title: "Rosemary & Citrus Ember Plate",
    pairing: "Served with Garlic Labneh",
    price: "₹620",
    veg: false,
    featured: false,
    description:
      "Crisp-skinned cuts kissed by live hardwood embers, finished with charred lemon and toasted herbs.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bakehouse-finish",
    code: "04",
    tag: "Bakehouse",
    title: "Caramelized Basque & Espresso",
    pairing: "Roasted Fig Compote",
    price: "₹360",
    veg: true,
    featured: false,
    description:
      "Deeply bronzed crust with a spoon-soft center, built to close a long table.",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
  },
];

function DietaryDot({ veg }) {
  return (
    <span
      title={veg ? "Vegetarian" : "Contains Meat"}
      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
        veg ? "border-emerald-700/80" : "border-[#8c3b2b]/80"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          veg ? "bg-emerald-700" : "bg-[#8c3b2b]"
        }`}
      />
    </span>
  );
}

export default function SignatureSection({ onReserveClick }) {
  const lead = SIGNATURES[0];
  const others = SIGNATURES.slice(1);

  return (
    <section
      id="signatures"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1c1917]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">04</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Chef’s Selection
              </p>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              Signature <span className="italic text-[#8c5e35]">Pours & Plates</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4f4841] sm:text-base">
            Four anchor pieces that define our counter—chosen for texture,
            smoke, and a finish people order twice.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Lead Feature (Left) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col border border-[#1c1917]/15 bg-[#fcf9f4] lg:col-span-6"
          >
            <span className="pointer-events-none absolute -left-px -top-px z-10 h-4 w-4 border-l-2 border-t-2 border-[#8c5e35]" />
            <span className="pointer-events-none absolute -bottom-px -right-px z-10 h-4 w-4 border-b-2 border-r-2 border-[#8c5e35]" />

            <div className="relative aspect-[4/4] w-full overflow-hidden border-b border-[#1c1917]/12 bg-[#e8dfd2]">
              <img
                src={lead.image}
                alt={lead.title}
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 border border-[#1c1917]/15 bg-[#f6f1e9]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#1c1917] backdrop-blur-sm">
                <Flame className="h-3 w-3 text-[#8c5e35]" />
                <span>House Anchor</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-[#8c5e35]">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="font-mono">{lead.code}</span>
                    <span>•</span>
                    <span>{lead.tag}</span>
                  </span>
                  <DietaryDot veg={lead.veg} />
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl font-normal text-[#1c1917] transition group-hover:text-[#8c5e35] sm:text-4xl">
                    {lead.title}
                  </h3>
                  <span className="shrink-0 font-serif text-2xl text-[#1c1917]">
                    {lead.price}
                  </span>
                </div>

                <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#6e645b]">
                  {lead.pairing}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#4f4841] sm:text-base">
                  {lead.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#1c1917]/12 pt-5">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="group/btn inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#1c1917] transition hover:text-[#8c5e35]"
                >
                  <span>Reserve for Tasting</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Supporting Stack (Right) */}
          <div className="flex flex-col divide-y divide-[#1c1917]/15 border-y border-[#1c1917]/15 lg:col-span-6">
            {others.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col gap-5 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-7 sm:py-7"
              >
                <div className="relative h-40 w-full shrink-0 overflow-hidden border border-[#1c1917]/15 bg-[#e8dfd2] sm:h-40 sm:w-44">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-[#8c5e35]">
                    <span className="inline-flex items-center gap-2">
                      <span className="font-mono">{item.code}</span>
                      <span>/</span>
                      <span>{item.tag}</span>
                    </span>
                    <DietaryDot veg={item.veg} />
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-normal text-[#1c1917] transition group-hover:text-[#8c5e35]">
                      {item.title}
                    </h3>
                    <span className="shrink-0 font-serif text-xl text-[#1c1917]">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#6e645b]">
                    {item.pairing}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#574e45]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}