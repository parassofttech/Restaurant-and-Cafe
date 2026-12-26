import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Check } from "lucide-react";

const REVIEWS = [
  {
    id: "rev-01",
    code: "01",
    guest: "Rhea Kapoor",
    role: "Morning Regular",
    ordered: "Brown Sugar Cortado & Cardamom Knot",
    quote:
      "The room stays quiet even when it is full. The espresso pulls clean, the pastries arrive warm, and nothing feels hurried.",
  },
  {
    id: "rev-02",
    code: "02",
    guest: "Siddharth Menon",
    role: "Supper Guest",
    ordered: "Charred Heirloom & Burrata Pie",
    quote:
      "That blistered crust with chili honey is hard to forget. Service reads the table well—attentive without hovering.",
  },
  {
    id: "rev-03",
    code: "03",
    guest: "Ananya Deshmukh",
    role: "Weekend Table",
    ordered: "Single-Origin Pour Over & Basque Cheesecake",
    quote:
      "Feels like a real print menu brought to life. Honest ingredients, balanced portions, and lighting that makes everyone stay an extra hour.",
  },
  {
    id: "rev-04",
    code: "04",
    guest: "Kabir Sethi",
    role: "Long-Table Host",
    ordered: "Rosemary & Citrus Ember Plate",
    quote:
      "Hosted a small team dinner here and the pacing was spot-on. Every course landed hot and well-seasoned.",
  },
];

export default function ReviewsSection({ onReserveClick }) {
  const [activeId, setActiveId] = useState(REVIEWS[0].id);

  return (
    <section
      id="reviews"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1c1917]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">07</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Guest Ledger
              </p>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              Notes From <span className="italic text-[#8c5e35]">The Table</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#5e544b]">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1c1917] text-[#f6f1e9]">
                <Check className="h-2.5 w-2.5" />
              </span>
              4.9 Dining Score
            </span>
            <span className="h-4 w-px bg-[#1c1917]/20" />
            <span>Repeat Guests</span>
          </div>
        </div>

        {/* Sharp Editorial Quote Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {REVIEWS.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`group relative flex cursor-pointer flex-col justify-between border p-7 transition sm:p-9 ${
                  isActive
                    ? "border-[#1c1917] bg-[#fcf9f4]"
                    : "border-[#1c1917]/15 bg-[#fcf9f4]/70 hover:border-[#8c5e35]"
                }`}
              >
                {isActive && (
                  <>
                    <span className="pointer-events-none absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#8c5e35]" />
                    <span className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#8c5e35]" />
                  </>
                )}

                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#8c5e35]">
                    <span className="inline-flex items-center gap-2.5">
                      <span className="font-mono">{item.code}</span>
                      <span>/</span>
                      <span>{item.role}</span>
                    </span>
                    <Quote className="h-4 w-4 text-[#8c5e35]/70" />
                  </div>

                  <blockquote className="mt-5 border-l border-[#8c5e35]/50 pl-5 font-serif text-2xl font-light leading-snug text-[#1c1917] sm:text-[1.65rem]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#1c1917]/12 pt-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-serif text-lg text-[#1c1917]">
                      {item.guest}
                    </p>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#6e645b]">
                      Ordered: {item.ordered}
                    </p>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8c5e35]">
                    Verified Visit
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#1c1917]/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#5e544b]">
            Fresh roasts, wood-fired plates, and quiet corners every day
          </p>

          <button
            type="button"
            onClick={onReserveClick}
            className="group inline-flex items-center gap-3 border border-[#1c1917] bg-[#1c1917] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
          >
            <span>Reserve a Table</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}