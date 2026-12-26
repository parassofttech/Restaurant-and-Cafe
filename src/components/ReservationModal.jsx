import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Users,
  Check,
  ArrowUpRight,
  Phone,
} from "lucide-react";

const TIME_SLOTS = [
  "12:30 PM",
  "1:30 PM",
  "2:30 PM",
  "6:30 PM",
  "7:30 PM",
  "8:30 PM",
  "9:30 PM",
  "10:15 PM",
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 8];

export default function ReservationSection({ phoneNumber = "+91 98765 43210" }) {
  const today = new Date().toISOString().split("T")[0];

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("7:30 PM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="reserve"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">03</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Reservations
              </p>
            </div>

            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              Hold a <span className="italic text-[#8c5e35]">Table</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#4f4841]">
              Whether it is a quiet morning pour-over, a working lunch, or a
              long evening supper, book your spot directly below. Walk-ins are
              always welcome at the counter.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#1c1917]/15 pt-8 text-sm">
              <div className="flex items-center justify-between border-b border-[#1c1917]/10 pb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#6e645b]">
                  Service Hours
                </span>
                <span className="font-medium text-[#1c1917]">
                  9:00 AM – 11:30 PM
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#1c1917]/10 pb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#6e645b]">
                  Table Hold
                </span>
                <span className="font-medium text-[#1c1917]">15 Minutes</span>
              </div>

              <div className="flex items-center justify-between pb-1">
                <span className="text-xs uppercase tracking-[0.2em] text-[#6e645b]">
                  Direct Desk
                </span>
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-medium text-[#1c1917] transition hover:text-[#8c5e35]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
                  <span>{phoneNumber}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Inline Booking Form (Always Visible) */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#1c1917]/20 bg-[#fcf9f4] p-6 sm:p-10">
              <span className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-[#8c5e35]" />
              <span className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#8c5e35]" />

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Guests */}
                  <div>
                    <label className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]">
                      <Users className="h-3.5 w-3.5 text-[#8c5e35]" />
                      Party Size
                    </label>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                      {GUEST_OPTIONS.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuests(num)}
                          className={`border py-2.5 text-sm font-medium transition ${
                            guests === num
                              ? "border-[#1c1917] bg-[#1c1917] text-[#f6f1e9]"
                              : "border-[#1c1917]/20 bg-[#f6f1e9] text-[#1c1917] hover:border-[#8c5e35]"
                          }`}
                        >
                          {num === 8 ? "8+" : num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="section-reserve-date"
                        className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#8c5e35]" />
                        Date
                      </label>
                      <input
                        id="section-reserve-date"
                        type="date"
                        min={today}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3 text-sm text-[#1c1917] focus:border-[#8c5e35] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]">
                        <Clock className="h-3.5 w-3.5 text-[#8c5e35]" />
                        Time Slot
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3 text-sm text-[#1c1917] focus:border-[#8c5e35] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="section-reserve-name"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="section-reserve-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Verma"
                        className="w-full border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#968b80] focus:border-[#8c5e35] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="section-reserve-phone"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="section-reserve-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#968b80] focus:border-[#8c5e35] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label
                      htmlFor="section-reserve-note"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#5c534a]"
                    >
                      Special Request (Optional)
                    </label>
                    <textarea
                      id="section-reserve-note"
                      rows={2}
                      value={note}
                
                
                
                
                
                
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Window seating, celebration setup, dietary notes..."
                      className="w-full resize-none border border-[#1c1917]/20 bg-[#f6f1e9] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#968b80] focus:border-[#8c5e35] focus:outline-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#1c1917]/15 pt-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#695f56]">
                      No prepayment required. Instant desk confirmation.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2.5 bg-[#1c1917] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:bg-[#8c5e35]"
                    >
                      <span>Confirm Table</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#8c5e35] bg-[#8c5e35]/10 text-[#8c5e35]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#1c1917]">
                    Table Requested
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#574e45]">
                    Thank you, <strong className="text-[#1c1917]">{name}</strong>.
                    Your request for{" "}
                    <strong className="text-[#1c1917]">
                      {guests === 8 ? "8+" : guests} guests
                    </strong>{" "}
                    on <strong className="text-[#1c1917]">{date}</strong> at{" "}
                    <strong className="text-[#1c1917]">{time}</strong> has been
                    noted. We will confirm on {phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setNote("");
                    }}
                    className="mt-8 border border-[#1c1917] bg-[#1c1917] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                  >
                    Book Another Table
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}