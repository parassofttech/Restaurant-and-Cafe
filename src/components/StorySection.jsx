import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Flame, Coffee, Wheat } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    title: "Wood-Fired Kitchen",
    description:
      "Every flatbread, roast, and charred plate meets live fire for depth you can taste.",
  },
  {
    icon: Coffee,
    title: "Small-Batch Roastery",
    description:
      "Single-origin lots roasted in micro-batches so every pour stays bright and aromatic.",
  },
  {
    icon: Wheat,
    title: "Daily Bakehouse",
    description:
      "Slow-fermented sourdough and laminated pastries pulled warm from the oven each morning.",
  },
];

export default function StorySection({ onExploreMenu }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const mainImgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const insetImgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative w-full overflow-hidden border-t border-[#1c1916]/10 bg-[#f7f3ec] py-24 text-[#1c1916] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Layered Editorial Visuals */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#1c1916]/15 bg-[#eae2d6]">
              <motion.img
                style={{ y: mainImgY, scale: 1.08 }}
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85"
                alt="Artisanal plating in warm dining light"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Sharp Corner Hairlines */}
            <span className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 border-l border-t border-[#8c5a32]" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 hidden h-6 w-6 border-b border-r border-[#8c5a32] sm:block" />

            {/* Floating Inset Coffee Craft Card */}
            <motion.div
              style={{ y: insetImgY }}
              className="absolute -bottom-8 right-4 hidden w-48 border border-[#1c1916]/15 bg-[#fdfbf7] p-2 shadow-xl sm:block md:-right-6 md:w-56"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
                  alt="Freshly poured specialty coffee"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1 pb-1 text-[10px] uppercase tracking-[0.2em] text-[#8c5a32]">
                <span>Crafted Daily</span>
                <span className="font-mono text-[#1c1916]/60">01</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-6 lg:pl-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-xs text-[#8c5a32]">01</span>
                <span className="h-px w-10 bg-[#8c5a32]/60" />
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5a32]">
                  Our Philosophy
                </p>
              </div>

              <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-[#1c1916] sm:text-5xl">
                Built for slow mornings,{" "}
                <span className="italic text-[#8c5a32]">
                  open-fire evenings
                </span>
                , and honest food.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#4f473e] sm:text-lg">
                We started with a simple idea: food and coffee taste better when
                nothing is rushed. From hand-selected seasonal produce to beans
                roasted in small batches, every detail on the table is shaped by
                patience, heat, and craft.
              </p>

              {/* Editorial Pull Quote */}
              <blockquote className="mt-8 border-l-2 border-[#8c5a32] pl-5 font-serif text-xl italic leading-snug text-[#2c2620]">
                “Good hospitality isn’t loud—it’s the warmth of fresh bread, a
                well-pulled shot, and a table that feels like yours.”
              </blockquote>

              {/* 3 Craft Pillars */}
              <div className="mt-10 grid gap-6 border-t border-[#1c1916]/15 pt-8 sm:grid-cols-3">
                {PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="space-y-2.5">
                      <Icon className="h-4 w-4 text-[#8c5a32]" />
                      <h3 className="font-serif text-lg font-normal text-[#1c1916]">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#665c51]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Action Link */}
              <div className="mt-10">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="group inline-flex items-center gap-3 border border-[#1c1916] bg-[#1c1916] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f7f3ec] transition hover:border-[#8c5a32] hover:bg-[#8c5a32]"
                >
                  <span>Explore the Menu</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}