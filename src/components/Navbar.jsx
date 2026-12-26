import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Roastery", href: "#signatures" },
  { label: "Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
];

export default function Navbar({
  brandName = "MAISON",
  brandTagline = "Kitchen • Roastery",
  phoneNumber = "+91 98765 43210",
  onReserveClick,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#1c1917]/15 bg-[#f6f1e9]/92 py-3.5 shadow-sm shadow-[#1c1917]/5 backdrop-blur-xl"
            : "border-b border-[#1c1917]/10 bg-[#f6f1e9]/75 py-5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Brand Wordmark */}
          <a href="#" className="group flex items-center gap-3.5">
            <span className="relative flex h-8 w-8 items-center justify-center border border-[#8c5e35] bg-[#fcf9f4] font-serif text-xs tracking-widest text-[#8c5e35] transition group-hover:border-[#1c1917] group-hover:bg-[#1c1917] group-hover:text-[#f6f1e9]">
              {brandName.charAt(0)}
            </span>
            <div className="leading-none">
              <span className="block font-serif text-lg tracking-[0.18em] text-[#1c1917] sm:text-xl">
                {brandName}
              </span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.26em] text-[#8c5e35]">
                {brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#4f4841] transition hover:text-[#1c1917]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#8c5e35] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#4f4841] transition hover:text-[#8c5e35]"
            >
              <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={onReserveClick}
              className="group inline-flex items-center gap-2 border border-[#1c1917] bg-[#1c1917] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
            >
              <span>Reserve</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center border border-[#1c1917]/20 bg-[#fcf9f4] text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Slide Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#1c1917]/45 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-[82%] max-w-sm flex-col justify-between border-l border-[#1c1917]/15 bg-[#f6f1e9] p-7 text-[#1c1917] shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1c1917]/15 pb-5">
                  <span className="font-serif text-lg tracking-[0.16em] text-[#1c1917]">
                    {brandName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="flex h-9 w-9 items-center justify-center border border-[#1c1917]/20 bg-[#fcf9f4] text-[#1c1917] transition hover:border-[#8c5e35]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-[#1c1917]/12">
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4 font-serif text-2xl font-light text-[#1c1917] transition hover:text-[#8c5e35]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#8c5e35]">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#1c1917]/15 pt-6">
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 border border-[#1c1917]/20 bg-[#fcf9f4] py-3.5 text-xs uppercase tracking-[0.2em] text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
                  <span>{phoneNumber}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReserveClick?.();
                  }}
                  className="flex w-full items-center justify-center gap-2 border border-[#1c1917] bg-[#1c1917] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                >
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}