"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    title: "Nail Art & Manicures",
    description:
      "From classic polish to intricate nail art, every detail is crafted with precision and elegance. We use premium products to keep your nails strong, healthy, and beautiful.",
    accent: "#F0D6CF",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Lash Extensions",
    description:
      "Dramatic or natural — our lash artists create custom sets that frame your eyes perfectly. Wake up flawless, every morning.",
    accent: "#EDE0D4",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M5 3l14 9-14 9V3z" />
      </svg>
    ),
    title: "Brow Styling",
    description:
      "Perfectly shaped brows that complement your unique features. Threading, waxing, lamination, and tinting — all with artisan precision.",
    accent: "#F5EDD8",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: "Full Glam Makeup",
    description:
      "From soft everyday looks to red-carpet glamour, our makeup artists blend artistry with your personal style — enhancing your natural beauty.",
    accent: "#F0D6CF",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Hair Color & Styling",
    description:
      "Balayage, highlights, glossing, and precision cuts. Our hair specialists bring vibrancy, dimension, and movement to your look.",
    accent: "#EDE0D4",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
        <path d="M8.5 8.5s.5-1.5 3.5-1.5 3.5 1.5 3.5 1.5" />
        <path d="M8 14a7 7 0 008 0" />
      </svg>
    ),
    title: "Facials & Skincare",
    description:
      "Indulgent treatments tailored to your skin type — from deep cleansing facials to radiance-boosting protocols. Reveal your glow.",
    accent: "#F5EDD8",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="services"
      ref={ref}
      className="py-28 lg:py-36 bg-[#F5EDD8]/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-[42px] sm:text-[52px] leading-[1.1] font-light text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            The Merli Beauty
            <br />
            <em className="not-italic text-[#C9A96E]">Experience</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[15px] leading-[1.8] text-[#3D2B1A]/65 max-w-md"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Each service is a ritual — a moment crafted for you alone.
          </motion.p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative flex flex-col gap-5 p-8 bg-[#FAF7F2] rounded-3xl shadow-sm hover:shadow-lg hover:shadow-[#1E1208]/8 transition-shadow duration-300 overflow-hidden"
            >
              {/* Accent blob */}
              <div
                className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-50 transition-all duration-500 group-hover:scale-150 group-hover:opacity-70"
                style={{ backgroundColor: s.accent }}
              />

              {/* Icon */}
              <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center text-[#C9A96E]"
                style={{ backgroundColor: s.accent }}>
                {s.icon}
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col gap-3">
                <h3
                  className="text-[22px] font-light text-[#1E1208] leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {s.title}
                </h3>
                <div className="w-8 h-[1px] bg-[#C9A96E]/60 group-hover:w-14 transition-all duration-400" />
                <p
                  className="text-[13.5px] leading-[1.8] text-[#3D2B1A]/65"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {s.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
