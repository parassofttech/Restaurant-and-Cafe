import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight, Phone } from "lucide-react";

const FAQS = [
  {
    id: "faq-01",
    code: "01",
    question: "Do I need a reservation, or do you accept walk-ins?",
    answer:
      "Walk-ins are always welcome at the coffee counter and select tables. For weekend lunches, supper hours, or groups above four, we recommend holding a table in advance.",
  },
  {
    id: "faq-02",
    code: "02",
    question: "Can you accommodate vegetarian, vegan, or allergen requests?",
    answer:
      "Yes. Almost our entire bakehouse and roastery line has plant-forward options, and our kitchen adjusts sauces and toppings on request. Let your server know before ordering.",
  },
  {
    id: "faq-03",
    code: "03",
    question: "How long do you hold a reserved table?",
    answer:
      "We hold reservations for 15 minutes past the booked slot. If your arrival shifts, a quick call to the desk lets us keep your table without releasing it.",
  },
  {
    id: "faq-04",
    code: "04",
    question: "Do you host private suppers or small team gatherings?",
    answer:
      "Yes—long-table menus, acoustic evenings, and tasting salons can be tailored for 6 to 24 guests. Select a format in the Events section or request a sample deck.",
  },
  {
    id: "faq-05",
    code: "05",
    question: "Are whole-bean roasts and pastries available for takeaway?",
    answer:
      "Freshly pulled pours, laminated pastries, and sealed retail bags of our current roast lots are packed to order throughout service hours.",
  },
];

export default function FAQSection({
  phoneNumber = "+91 98765 43210",
  onReserveClick,
}) {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs text-[#8c5e35]">08</span>
                <span className="h-px w-10 bg-[#8c5e35]/60" />
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                  Practical Notes
                </p>
              </div>

              <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
                Common <span className="italic text-[#8c5e35]">Questions</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#4f4841]">
                Everything you need before arriving—seating pace, dietary prep,
                group tables, and counter takeaway.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#1c1917]/15 pt-7">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="group inline-flex items-center gap-3 border border-[#1c1917] bg-[#1c1917] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                >
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>

                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 border border-[#1c1917]/25 bg-[#fcf9f4] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Sharp Accordion List */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#1c1917]/20">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`border-b border-[#1c1917]/15 transition-colors ${
                      isOpen ? "bg-[#fcf9f4]" : "bg-transparent"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 px-4 py-6 text-left sm:px-6 sm:py-7"
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span className="pt-1 font-mono text-xs text-[#8c5e35]">
                          {item.code}
                        </span>
                        <span className="font-serif text-xl font-normal leading-snug text-[#1c1917] sm:text-2xl">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition ${
                          isOpen
                            ? "border-[#1c1917] bg-[#1c1917] text-[#f6f1e9]"
                            : "border-[#1c1917]/25 text-[#1c1917]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-7 pl-12 pr-6 text-sm leading-relaxed text-[#4f4841] sm:px-6 sm:pb-8 sm:pl-16 sm:text-base">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}