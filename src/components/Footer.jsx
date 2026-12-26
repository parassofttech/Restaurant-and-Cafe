import React, { useState } from "react";
import { ArrowUpRight, ArrowUp, Check, Phone, Mail } from "lucide-react";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Signatures", href: "#signatures" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer({
  brandName = "Maison Hearth",
  phoneNumber = "+91 98765 43210",
  email = "hello@maisonhearth.in",
  onReserveClick,
}) {
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subscriberEmail.trim()) return;
    setSubscribed(true);
    setSubscriberEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-[#1c1917]/20 bg-[#cac5bc] text-[#1c1917]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        {/* Top Editorial Grid */}
        <div className="grid gap-12 border-b border-[#1c1917]/15 pb-16 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Seasonal Dispatch */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#8c5e35]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Kitchen & Roastery
              </span>
            </div>

            <a
              href="#"
              className="mt-4 inline-block font-serif text-4xl font-light tracking-[-0.015em] text-[#1c1917] sm:text-5xl"
            >
              {brandName}
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4f4841]">
              Small-batch coffee, slow-fermented bakehouse staples, and
              open-fire plates served from morning until late supper.
            </p>

            {/* Minimal Notes Form */}
            <div className="mt-8 max-w-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5c534a]">
                Seasonal Roast & Menu Notes
              </p>

              {!subscribed ? (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex flex-col gap-2.5 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="Enter email for dispatches..."
                    className="min-w-0 flex-1 border border-[#1c1917]/25 bg-[#f2efe9] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#786e65] focus:border-[#8c5e35] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#1c1917] bg-[#1c1917] px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#f2efe9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                  >
                    <span>Join</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              ) : (
                <div className="mt-3 inline-flex items-center gap-2.5 border border-[#8c5e35]/45 bg-[#f2efe9] px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#1c1917]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#8c5e35] text-[#f2efe9]">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>Added to seasonal ledger</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Index */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8c5e35]">
              Index
            </p>
            <ul className="mt-5 space-y-3 border-t border-[#1c1917]/15 pt-5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-serif text-xl text-[#1c1917] transition hover:text-[#8c5e35]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service & Direct Desk */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8c5e35]">
              Service & Desk
            </p>

            <div className="mt-5 space-y-4 border-t border-[#1c1917]/15 pt-5 text-sm">
              <div className="flex items-center justify-between border-b border-[#1c1917]/12 pb-3">
                <span className="text-xs uppercase tracking-[0.18em] text-[#5c534a]">
                  Roastery & Bakehouse
                </span>
                <span className="font-medium text-[#1c1917]">
                  9:00 AM – 11:30 PM
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#1c1917]/12 pb-3">
                <span className="text-xs uppercase tracking-[0.18em] text-[#5c534a]">
                  Hearth Kitchen
                </span>
                <span className="font-medium text-[#1c1917]">
                  12:00 PM – 11:15 PM
                </span>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 text-[#1c1917] transition hover:text-[#8c5e35]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
                  <span>{phoneNumber}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 text-[#1c1917] transition hover:text-[#8c5e35]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8c5e35]" />
                  <span>{email}</span>
                </a>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#1c1917] bg-[#f2efe9] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1c1917] transition hover:border-[#8c5e35] hover:bg-[#8c5e35] hover:text-[#f2efe9]"
                >
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sign-Off Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs uppercase tracking-[0.2em] text-[#5c534a] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span>Crafted for Slow Tables</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 border border-[#1c1917]/25 bg-[#f2efe9] px-3.5 py-2 text-[11px] font-medium text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}