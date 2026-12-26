
import React from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  ArrowUpRight,
  Heart,
  MessageCircle,
  Camera,
} from "lucide-react";

const instagramImages = [
  {
    id: 1,
    image: "/images/instagram/instagram-1.jpg",
    title: "A Beautiful Plate",
    category: "Food",
    likes: "248",
    comments: "18",
  },
  {
    id: 2,
    image: "/images/instagram/instagram-2.jpg",
    title: "Coffee Moments",
    category: "Coffee",
    likes: "186",
    comments: "12",
  },
  {
    id: 3,
    image: "/images/instagram/instagram-3.jpg",
    title: "The Dining Experience",
    category: "Interiors",
    likes: "312",
    comments: "24",
  },
  {
    id: 4,
    image: "/images/instagram/instagram-4.jpg",
    title: "Sweet Little Things",
    category: "Desserts",
    likes: "205",
    comments: "16",
  },
  {
    id: 5,
    image: "/images/instagram/instagram-5.jpg",
    title: "Made with Passion",
    category: "Our Kitchen",
    likes: "274",
    comments: "21",
  },
  {
    id: 6,
    image: "/images/instagram/instagram-6.jpg",
    title: "Moments at Maison",
    category: "Lifestyle",
    likes: "391",
    comments: "32",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const InstagramSection = () => {
  return (
    <section
      id="instagram"
      className="relative overflow-hidden bg-[#F4EFE6] py-24 sm:py-28 lg:py-36"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 border border-[#D8C9B5]/40" />

      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 border border-[#D8C9B5]/40" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14 text-center lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B4775B]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#A76549] sm:text-xs">
              Follow Our Journey
            </span>

            <span className="h-px w-10 bg-[#B4775B]" />
          </div>

          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center border border-[#B4775B] text-[#A76549]">
              <Instagram size={25} strokeWidth={1.4} />
            </div>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.04em] text-[#45372E] sm:text-5xl md:text-6xl lg:text-7xl">
            A Little More
            <br />
            <span className="font-light italic text-[#B4775B]">
              Maison, Every Day.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#82766A] sm:text-base">
            From beautifully plated dishes to your favourite coffee moments,
            take a closer look at the little things that make life delicious.
          </p>
        </motion.div>

        {/* Instagram Profile Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex flex-col items-center justify-between gap-6 border-y border-[#D7C9B7] py-6 sm:flex-row"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center border border-[#B4775B] bg-[#EDE4D8] font-serif text-xl text-[#A76549]">
              M
            </div>

            <div>
              <h3 className="font-serif text-xl text-[#45372E]">
                Maison
              </h3>

              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#918476]">
                Restaurant & Café
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A76549]">
              Share Your Maison Moments
            </p>

            <p className="mt-2 text-xs text-[#82766A]">
              Tag us in your favourite memories.
            </p>
          </div>
        </motion.div>

        {/* Instagram Image Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
          {instagramImages.map((item, index) => (
            <motion.a
              key={item.id}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title} on Instagram`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
              }}
              className="group relative block aspect-[4/5] overflow-hidden bg-[#E6DCCE]"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-[#2C211A]/0 transition-all duration-500 group-hover:bg-[#2C211A]/65" />

              {/* Instagram Icon */}
              <div className="absolute right-3 top-3 flex h-9 w-9 translate-y-2 items-center justify-center border border-white/60 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Instagram size={16} />
              </div>

              {/* Image Details */}
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                <span className="mb-2 block text-[8px] font-semibold uppercase tracking-[0.2em] text-[#E7C5A8] sm:text-[9px]">
                  {item.category}
                </span>

                <h3 className="font-serif text-lg leading-tight text-white sm:text-xl">
                  {item.title}
                </h3>

                <div className="mt-4 flex items-center gap-4 text-[10px] text-white/90">
                  <span className="flex items-center gap-1.5">
                    <Heart size={13} />
                    {item.likes}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <MessageCircle size={13} />
                    {item.comments}
                  </span>
                </div>
              </div>

              {/* Default Category Label */}
              <div className="absolute bottom-3 left-3 transition-all duration-300 group-hover:translate-y-3 group-hover:opacity-0">
                <span className="bg-[#F4EFE6]/90 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#594638] backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-between gap-7 border-t border-[#D7C9B7] pt-10 text-center lg:mt-16 lg:flex-row lg:text-left"
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#B4775B] text-[#A76549]">
              <Camera size={24} strokeWidth={1.4} />
            </div>

            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#A76549]">
                Be Part of Our Story
              </span>

              <h3 className="mt-2 font-serif text-2xl text-[#45372E] sm:text-3xl">
                Every Moment Has a Story.
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#82766A]">
                Visit us, capture your moments and share them with us.
              </p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-4 bg-[#A76549] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#75432F]"
          >
            <Instagram size={17} />

            Follow Maison

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

        {/* Hashtag */}
        <div className="mt-12 text-center">
          <p className="font-serif text-xl italic text-[#A76549] sm:text-2xl">
            #MomentsAtMaison
          </p>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
