import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Expand } from "lucide-react";

const FILTERS = [
  { id: "all", label: "All Frames" },
  { id: "space", label: "Dining Room" },
  { id: "plates", label: "Plates & Hearth" },
  { id: "coffee", label: "Coffee Bar" },
];

const GALLERY_ITEMS = [
  {
    id: "frame-01",
    code: "01",
    category: "space",
    title: "Warm Evening Tables",
    caption: "Soft amber lighting set for unhurried conversation.",
    aspect: "md:col-span-6 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "frame-02",
    code: "02",
    category: "coffee",
    title: "Morning Extraction",
    caption: "Double shots pulled over warm ceramic.",
    aspect: "md:col-span-3 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "frame-03",
    code: "03",
    category: "plates",
    title: "Hearth Finish",
    caption: "Blistered crust and seasonal herbs straight from the oven.",
    aspect: "md:col-span-3 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "frame-04",
    code: "04",
    category: "plates",
    title: "Shared Table Plating",
    caption: "Layered textures built for passing across the table.",
    aspect: "md:col-span-4 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "frame-05",
    code: "05",
    category: "space",
    title: "Counter Corner",
    caption: "Natural daylight and raw grain across the bar.",
    aspect: "md:col-span-4 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "frame-06",
    code: "06",
    category: "coffee",
    title: "Slow Pour Service",
    caption: "Small-lot beans weighed and brewed to order.",
    aspect: "md:col-span-4 aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function GallerySection({ onReserveClick }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1c1917]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">05</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Visual Journal
              </p>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              Atmosphere & <span className="italic text-[#8c5e35]">Frames</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-6">
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative pb-1.5 text-xs font-medium uppercase tracking-[0.2em] transition ${
                    isActive
                      ? "text-[#1c1917]"
                      : "text-[#6e645b] hover:text-[#1c1917]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="galleryUnderline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8c5e35]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const spanClass =
                activeFilter === "all"
                  ? item.aspect
                  : "md:col-span-4 aspect-[4/3]";

              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  onClick={() => setSelected(item)}
                  className={`group relative cursor-pointer overflow-hidden border border-[#1c1917]/15 bg-[#e8dfd2] ${spanClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />

                  {/* Subtle Bottom Scrim & Editorial Label */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12100d]/80 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#f6f1e9]">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#e7c8a0]">
                        {item.code} / {item.category}
                      </span>
                      <figcaption className="mt-1 font-serif text-2xl font-light leading-tight">
                        {item.title}
                      </figcaption>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#f6f1e9]/35 bg-[#12100d]/60 text-[#f6f1e9] transition group-hover:border-[#e7c8a0] group-hover:text-[#e7c8a0]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#1c1917]/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#5e544b]">
            Click any frame to inspect • Fresh pours & plates all day
          </p>

          <button
            type="button"
            onClick={onReserveClick}
            className="group inline-flex items-center gap-3 border border-[#1c1917] bg-[#1c1917] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6f1e9] transition hover:border-[#8c5e35] hover:bg-[#8c5e35]"
          >
            <span>Book Your Table</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Sharp Frame Inspector */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-[#0c0b09]/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-10 w-full max-w-4xl border border-white/20 bg-[#12100d] text-[#f6f1e9] shadow-2xl"
            >
              <span className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-[#e7c8a0]" />
              <span className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#e7c8a0]" />

              <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#d6ad7c]">
                  <span className="font-mono">{selected.code}</span>
                  <span>•</span>
                  <span>{selected.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close preview"
                  className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition hover:border-[#e7c8a0] hover:text-[#e7c8a0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 px-5 py-4 text-sm text-[#d6c9b6] sm:flex-row sm:items-center sm:px-7">
                <p>{selected.caption}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    onReserveClick?.();
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#e7c8a0] transition hover:text-white"
                >
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}