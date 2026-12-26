import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Clock, Phone, Play, Pause } from "lucide-react";

const SLIDES = [
  {
    id: "dining",
    index: "01",
    eyebrow: "Open-Fire Kitchen",
    titleTop: "Charcoal, Smoke",
    titleBottom: "& Quiet Evenings.",
    subtitle:
      "Wood-fired flatbreads, slow-braised plates, and cellar pours crafted for tables that linger.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=75",
    primaryCta: "Reserve a Table",
    secondaryCta: "Evening Menu",
    highlightLabel: "Chef’s Counter",
    highlightValue: "7:00 PM Seating",
    metricLeft: "4.9",
    metricLeftSub: "Guest Score",
    metricRight: "Seasonal",
    metricRightSub: "Small Plates",
  },
  {
    id: "roastery",
    index: "02",
    eyebrow: "House Roastery",
    titleTop: "Morning Extracts",
    titleBottom: "Warm Crumb.",
    subtitle:
      "Small-batch single origins pulled alongside laminated pastry, cultured butter, and brioche.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=75",
    primaryCta: "Order Pickup",
    secondaryCta: "Coffee & Bakehouse",
    highlightLabel: "Roast Schedule",
    highlightValue: "Every 2 Hours",
    metricLeft: "100%",
    metricLeftSub: "Arabica Lots",
    metricRight: "08:30",
    metricRightSub: "First Pour",
  },
  {
    id: "cellar",
    index: "03",
    eyebrow: "Supper & Aperitivo",
    titleTop: "Amber Glass,",
    titleBottom: "Shared Table.",
    subtitle:
      "Botanical infusions, crisp citrus spritzes, and comforting mains built for unhurried nights.",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=75",
    primaryCta: "Book Supper",
    secondaryCta: "Cellar & Bites",
    highlightLabel: "Late Service",
    highlightValue: "Until Midnight",
    metricLeft: "12+",
    metricLeftSub: "House Infusions",
    metricRight: "Live",
    metricRightSub: "Vinyl Nights",
  },
];

const DURATION_MS = 6500;

export default function HeroSection({
  onReserveClick,
  onMenuClick,
  phoneNumber = "+91 98765 43210",
}) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  const slide = SLIDES[active];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const selectSlide = (idx) => {
    setActive(idx);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
      setProgressKey((k) => k + 1);
    }, DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#918e88] text-[#1c1917]"
    >
      {/* Full-Bleed Soft Editorial Backdrop (Warm Ivory Base, Zero Black) */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 scale-105"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={`${slide.id}-bg`}
            src={slide.image}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center saturate-75"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6f1e9]/85 via-[#f6f1e9]/65 to-[#f6f1e9]" />
      </motion.div>

      {/* Foreground Architectural Layout */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-6 pb-8 pt-24 sm:px-10 lg:px-14 lg:pt-28">
        {/* Top Utility Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1c1917]/15 pb-4 text-[11px] uppercase tracking-[0.22em] text-[#5c534a]">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-700" />
            <span>Kitchen Active • All-Day Service</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 text-[#1c1917] transition hover:text-[#8c5e35]"
            >
              <Phone className="h-3.5 w-3.5 text-[#8c5e35]" />
              <span>{phoneNumber}</span>
            </a>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="flex h-7 w-7 items-center justify-center border border-[#1c1917]/25 bg-[#fcf9f4] text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35]"
            >
              {paused ? (
                <Play className="h-3 w-3 translate-x-[0.5px]" />
              ) : (
                <Pause className="h-3 w-3" />
              )}
            </button>
          </div>
        </div>

        {/* Center Split Editorial Grid */}
        <div className="my-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-[#8c5e35]">
                    {slide.index}
                  </span>
                  <span className="h-px w-8 bg-[#8c5e35]/60" />
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                    {slide.eyebrow}
                  </p>
                </div>

                <h1 className="font-serif text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#1c1917] sm:text-6xl lg:text-[4.8rem]">
                  <span className="block">{slide.titleTop}</span>
                  <span className="block italic text-[#8c5e35]">
                    {slide.titleBottom}
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4f4841] sm:text-lg">
                  {slide.subtitle}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onReserveClick}
                    className="group inline-flex items-center gap-3 border border-[#1c1917] bg-[#1c1917] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f1e9] transition duration-300 hover:border-[#8c5e35] hover:bg-[#8c5e35]"
                  >
                    <span>{slide.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onMenuClick}
                    className="inline-flex items-center gap-2 border border-[#1c1917]/25 bg-[#fcf9f4] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#1c1917] transition hover:border-[#8c5e35] hover:text-[#8c5e35]"
                  >
                    <span>{slide.secondaryCta}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Crisp Editorial Photo Frame + Anchored Metric Strip */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Sharp Corner Hairlines */}
              <span className="pointer-events-none absolute -left-2 -top-2 z-20 h-6 w-6 border-l-2 border-t-2 border-[#8c5e35]" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 z-20 h-6 w-6 border-b-2 border-r-2 border-[#8c5e35]" />

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#1c1917]/20 bg-[#e8dfd2] shadow-2xl shadow-[#1c1917]/10">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={slide.id}
                    src={slide.image}
                    alt={`${slide.eyebrow} — ${slide.titleTop}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                {/* Crisp Bottom Caption Strip inside Frame */}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 bg-[#1c1917]/80 px-5 py-4 text-[#f6f1e9] backdrop-blur-md">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#e7c8a0]">
                      <Clock className="h-3 w-3" />
                      <span>{slide.highlightLabel}</span>
                    </div>
                    <p className="mt-0.5 font-serif text-xl font-light text-white">
                      {slide.highlightValue}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 text-right">
                    <div>
                      <span className="block font-serif text-lg text-[#e7c8a0]">
                        {slide.metricLeft}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#d6c9b6]">
                        {slide.metricLeftSub}
                      </span>
                    </div>
                    <div className="h-7 w-px bg-white/20" />
                    <div>
                      <span className="block font-serif text-lg text-white">
                        {slide.metricRight}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#d6c9b6]">
                        {slide.metricRightSub}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Thumbnail Strip + Progress */}
        <div className="grid gap-3 border-t border-[#1c1917]/15 pt-5 sm:grid-cols-3">
          {SLIDES.map((item, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSlide(idx)}
                className={`group relative flex items-center gap-3.5 border p-2.5 text-left transition ${
                  isActive
                    ? "border-[#1c1917] bg-[#fcf9f4]"
                    : "border-[#1c1917]/15 bg-[#fcf9f4]/65 hover:border-[#8c5e35]"
                }`}
              >
                <img
                  src={item.thumb}
                  alt={item.eyebrow}
                  className="h-11 w-14 shrink-0 border border-[#1c1917]/10 object-cover transition group-hover:scale-105"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#8c5e35]">
                    <span>{item.index}</span>
                    <span className="truncate text-[#6e645b]">
                      {item.eyebrow}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-serif text-base text-[#1c1917]">
                    {item.titleTop}
                  </p>
                </div>

                {isActive && (
                  <motion.span
                    key={`${item.id}-${progressKey}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? undefined : 1 }}
                    transition={{
                      duration: DURATION_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-[#8c5e35]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}