import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Calendar, Sparkles, Check } from "lucide-react";

const EVENT_FORMATS = [
  {
    id: "private-table",
    code: "01",
    title: "Long-Table Gatherings",
    capacity: "10 – 24 Guests",
    timing: "Lunch & Supper",
    description:
      "Dedicated family-style platters, wood-fired courses, and unhurried service built around one shared table.",
    includes: ["Curated Tasting Menu", "Dedicated Host", "Custom Floral Note"],
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "acoustic-evenings",
    code: "02",
    title: "Acoustic & Vinyl Nights",
    capacity: "Open Seating",
    timing: "Fridays • 8:00 PM",
    description:
      "Low-volume live sets, small-batch pours, and late bakehouse plates in an intimate room.",
    includes: ["House Infusions", "Late Bakehouse Tray", "Priority Counter"],
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "tasting-salon",
    code: "03",
    title: "Roastery & Pairing Salons",
    capacity: "6 – 14 Guests",
    timing: "Weekends • 4:30 PM",
    description:
      "Guided single-origin flights paired with warm laminated pastries and hearth-baked savories.",
    includes: ["Three Origin Flights", "Pastry Pairing", "Take-Home Roast"],
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function EventsSection({ onReserveClick }) {
  const [selectedId, setSelectedId] = useState(EVENT_FORMATS[0].id);
  const [email, setEmail] = useState("");
  const [requested, setRequested] = useState(false);

  const activeFormat =
    EVENT_FORMATS.find((item) => item.id === selectedId) || EVENT_FORMATS[0];

  const handleQuickRequest = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setRequested(true);
    setEmail("");
  };

  return (
    <section
      id="events"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1c1917]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">06</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Private & Seasonal
              </p>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              Gatherings & <span className="italic text-[#8c5e35]">Events</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4f4841] sm:text-base">
            Intimate milestones, team suppers, and weekend listening sessions
            hosted without stiff banquet menus.
          </p>
        </div>

        {/* Three Editorial Format Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {EVENT_FORMATS.map((item, idx) => {
            const isSelected = item.id === selectedId;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                onClick={() => {
                  setSelectedId(item.id);
                  setRequested(false);
                }}
                className={`group relative flex cursor-pointer flex-col border transition ${
                  isSelected
                    ? "border-[#1c1917] bg-[#fcf9f4]"
                    : "border-[#1c1917]/15 bg-[#fcf9f4]/70 hover:border-[#8c5e35]"
                }`}
              >
                {isSelected && (
                  <>
                    <span className="pointer-events-none absolute -left-px -top-px z-10 h-3.5 w-3.5 border-l-2 border-t-2 border-[#8c5e35]" />
                    <span className="pointer-events-none absolute -bottom-px -right-px z-10 h-3.5 w-3.5 border-b-2 border-r-2 border-[#8c5e35]" />
                  </>
                )}

                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1c1917]/12 bg-[#e8dfd2]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8c5e35]">
                      <span className="font-mono">{item.code}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#5e544b]">
                        <Users className="h-3.5 w-3.5 text-[#8c5e35]" />
                        {item.capacity}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-normal text-[#1c1917] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#6e645b]">
                      <Calendar className="h-3.5 w-3.5 text-[#8c5e35]" />
                      {item.timing}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#4f4841]">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#1c1917]/12 pt-4 text-xs text-[#3b352f]">
                    {item.includes.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8c5e35]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Selected Format Inquiry Bar */}
        <div className="mt-12 grid gap-8 border border-[#1c1917]/20 bg-[#fcf9f4] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8c5e35]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Selected Format: {activeFormat.title}</span>
            </div>
            <p className="mt-2 font-serif text-2xl font-light text-[#1c1917]">
              Request a sample menu or lock dates with our desk.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!requested ? (
              <form
                onSubmit={handleQuickRequest}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email for event deck..."
                  className="min-w-0 flex-1 border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3.5 text-sm text-[#1c1917] placeholder:text-[#8a7f75] focus:border-[#8c5e35] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#1c1917] bg-[#1c1917] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                >
                  <span>Send Deck</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4 border border-[#8c5e35]/40 bg-[#f6f1e9] px-5 py-3.5 text-sm text-[#1c1917]">
                <span className="inline-flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8c5e35] text-[#f6f1e9]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>
                    Deck queued for <strong>{activeFormat.title}</strong>.
                  </span>
                </span>
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#8c5e35] hover:text-[#1c1917]"
                >
                  <span>Book Table</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}