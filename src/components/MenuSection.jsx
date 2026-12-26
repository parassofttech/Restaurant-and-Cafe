import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";

const CATEGORIES = [
  { id: "all-day", label: "All-Day Plates" },
  { id: "wood-fired", label: "Wood-Fired" },
  { id: "roastery", label: "Coffee & Roastery" },
  { id: "bakehouse", label: "Bakehouse & Sweets" },
];

const MENU_ITEMS = [
  // All-Day Plates
  {
    id: "truffle-scramble",
    category: "all-day",
    name: "Wild Mushroom & Truffle Fold",
    description:
      "Soft herb eggs or tofu scramble, roasted shimeji, whipped ricotta, toasted sourdough.",
    price: "₹380",
    veg: true,
    note: "House Favorite",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "charred-avocado",
    category: "all-day",
    name: "Charred Avocado & Dukkah Tartine",
    description:
      "Smoked sea salt, pickled shallots, toasted nut & seed crumble, lemon oil.",
    price: "₹410",
    veg: true,
    note: "Plant-Forward",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "herb-chicken-bowl",
    category: "all-day",
    name: "Lemon-Thyme Roasted Chicken Bowl",
    description:
      "Charred broccolini, saffron grain pilaf, garlic labneh, toasted almond jus.",
    price: "₹520",
    veg: false,
    note: "Chef Pick",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "smoked-burrata",
    category: "all-day",
    name: "Heirloom Tomato & Burrata Plate",
    description:
      "Cold-pressed olive oil, basil oil, aged balsamic reduction, crisp lavash.",
    price: "₹460",
    veg: true,
    note: null,
    image:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80",
  },

  // Wood-Fired
  {
    id: "margherita-doc",
    category: "wood-fired",
    name: "San Marzano & Fior di Latte",
    description:
      "72-hour fermented dough, crushed tomatoes, fresh sweet basil, extra-virgin finish.",
    price: "₹540",
    veg: true,
    note: "Classic",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "hot-honey-pepperoni",
    category: "wood-fired",
    name: "Crisp Pepperoni & Chili Honey",
    description:
      "Aged mozzarella, charred edges, house-infused chili blossom honey, oregano.",
    price: "₹640",
    veg: false,
    note: "Crowd Pleaser",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "rosemary-potato",
    category: "wood-fired",
    name: "Paper-Thin Potato & Rosemary",
    description:
      "Scamorza cheese, confit garlic cream, cracked black pepper, sea salt.",
    price: "₹560",
    veg: true,
    note: null,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },

  // Coffee & Roastery
  {
    id: "spanish-cortado",
    category: "roastery",
    name: "Brown Sugar Cortado",
    description:
      "Double ristretto cut with steamed milk and caramelized jaggery reduction.",
    price: "₹230",
    veg: true,
    note: "Signature",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cold-brew-tonic",
    category: "roastery",
    name: "Citrus Cold Brew Tonic",
    description:
      "18-hour slow steep, botanical tonic water, expressed orange peel.",
    price: "₹260",
    veg: true,
    note: "Refreshing",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "v60-pour-over",
    category: "roastery",
    name: "Single-Origin Pour Over",
    description:
      "Hand-brewed filter carafe highlighting bergamot, stone fruit, and clean cocoa.",
    price: "₹290",
    veg: true,
    note: "Small Lot",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  },

  // Bakehouse & Sweets
  {
    id: "cardamom-bun",
    category: "bakehouse",
    name: "Warm Cardamom Knot",
    description:
      "Laminated brioche dough, freshly ground green cardamom, pearl sugar glaze.",
    price: "₹210",
    veg: true,
    note: "Freshly Baked",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "basque-cheesecake",
    category: "bakehouse",
    name: "Burnt Basque Cheesecake",
    description:
      "Caramelized crust, custard-soft center, served with roasted fig compote.",
    price: "₹340",
    veg: true,
    note: null,
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "espresso-tiramisu",
    category: "bakehouse",
    name: "Roastery Tiramisu",
    description:
      "House-pulled espresso soaked savoiardi, mascarpone cream, dark cacao dust.",
    price: "₹320",
    veg: true,
    note: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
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

export default function MenuSection({ onReserveClick }) {
  const [activeCategory, setActiveCategory] = useState("all-day");
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = q ? true : item.category === activeCategory;
      const matchesVeg = vegOnly ? item.veg : true;
      const matchesQuery = q
        ? item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        : true;
      return matchesCategory && matchesVeg && matchesQuery;
    });
  }, [activeCategory, vegOnly, query]);

  return (
    <section
      id="menu"
      className="relative w-full border-t border-[#1c1917]/10 bg-[#f6f1e9] py-24 text-[#1c1917] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1c1917]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-[#8c5e35]">02</span>
              <span className="h-px w-10 bg-[#8c5e35]/60" />
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8c5e35]">
                Daily Selection
              </p>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1c1917] sm:text-5xl lg:text-6xl">
              The <span className="italic text-[#8c5e35]">Menu</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4f4841] sm:text-base">
            Prepared to order using seasonal harvests, slow-fermented doughs,
            and house-roasted beans. Portions are balanced for sharing.
          </p>
        </div>

        {/* Controls Bar: Underline Tabs + Veg Toggle + Search */}
        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#1c1917]/12 pb-3 lg:border-b-0 lg:pb-0">
            {CATEGORIES.map((cat) => {
              const isActive = !query.trim() && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory(cat.id);
                  }}
                  className={`relative pb-2 text-xs font-medium uppercase tracking-[0.2em] transition ${
                    isActive
                      ? "text-[#1c1917]"
                      : "text-[#6e645b] hover:text-[#1c1917]"
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.span
                      layoutId="menuUnderline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8c5e35]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Search Input */}
            <div className="relative flex items-center border border-[#1c1917]/20 bg-[#fcf9f4] px-3.5 py-2 focus-within:border-[#8c5e35]">
              <Search className="mr-2.5 h-3.5 w-3.5 text-[#6e645b]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="w-40 bg-transparent text-xs text-[#1c1917] placeholder:text-[#8a7f75] focus:outline-none sm:w-48"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-[#6e645b] hover:text-[#1c1917]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Veg-Only Filter */}
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`inline-flex items-center gap-2.5 border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition ${
                vegOnly
                  ? "border-emerald-800 bg-emerald-900 text-[#f6f1e9]"
                  : "border-[#1c1917]/20 bg-[#fcf9f4] text-[#1c1917] hover:border-[#8c5e35]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  vegOnly ? "bg-emerald-300" : "bg-emerald-700"
                }`}
              />
              <span>Veg Only</span>
            </button>
          </div>
        </div>

        {/* Print-Menu Grid With Larger Sharp Images */}
        <div className="mt-12 border-t border-[#1c1917]/15">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${vegOnly}-${query}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="grid divide-y divide-[#1c1917]/12 lg:grid-cols-2 lg:gap-x-12 lg:divide-y-0"
            >
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-start gap-6 border-b border-[#1c1917]/12 py-7"
                  >
                    {/* Larger Sharp Dish Image */}
                    <div className="relative h-32 w-32 shrink-0 overflow-hidden border border-[#1c1917]/15 bg-[#e8dfd2] sm:h-36 sm:w-36 md:h-40 md:w-40">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Dish Details */}
                    <div className="min-w-0 flex-1 pt-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <DietaryDot veg={item.veg} />
                          <h3 className="font-serif text-xl font-normal text-[#1c1917] transition group-hover:text-[#8c5e35] sm:text-2xl">
                            {item.name}
                          </h3>
                        </div>

                        <span className="shrink-0 font-serif text-lg font-medium text-[#1c1917] sm:text-xl">
                          {item.price}
                        </span>
                      </div>

                      {item.note && (
                        <span className="mt-2 inline-block border border-[#8c5e35]/35 bg-[#8c5e35]/8 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#8c5e35]">
                          {item.note}
                        </span>
                      )}

                      <p className="mt-2.5 text-sm leading-relaxed text-[#574e45]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-16 text-center">
                  <p className="font-serif text-2xl text-[#1c1917]">
                    No matching dishes found
                  </p>
                  <p className="mt-2 text-sm text-[#5e544b]">
                    Try clearing your search or turning off the Veg Only filter.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Menu Footnote & CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#1c1917]/15 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#5e544b]">
            <span className="inline-flex items-center gap-2">
              <DietaryDot veg={true} /> Vegetarian
            </span>
            <span className="inline-flex items-center gap-2">
              <DietaryDot veg={false} /> Non-Vegetarian
            </span>
            <span>Taxes as applicable</span>
          </div>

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



