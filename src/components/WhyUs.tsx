"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M2 10h20" />
      </svg>
    ),
    title: "Accepts Credit Cards",
    description: "Pay with ease. All major credit cards accepted for a seamless, hassle-free experience.",
    tag: "Convenient",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
        <path d="M9 6h6" />
      </svg>
    ),
    title: "Contactless Payments",
    description: "Modern, touch-free payment options available — tap & go with Apple Pay, Google Pay, and more.",
    tag: "Modern",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    title: "Armenian Speaking",
    description: "Հայերեն ենք խոսում — we speak Armenian. Feel at home and be fully understood throughout your service.",
    tag: "Inclusive",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Verified Armenian Business",
    description: "Proudly listed on Hayashat — your trusted directory of verified Armenian-owned businesses.",
    tag: "Trusted",
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="why-us"
      ref={ref}
      className="py-28 lg:py-36 bg-[#1E1208] overflow-hidden relative"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C9A96E] blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#C9A96E] blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-[42px] sm:text-[52px] leading-[1.1] font-light text-[#FAF7F2]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Beauty Beyond
            <br />
            <em className="not-italic text-[#C9A96E]">Expectation</em>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative flex flex-col gap-5 p-7 rounded-3xl border border-[#FAF7F2]/8 bg-[#FAF7F2]/5 hover:bg-[#FAF7F2]/10 hover:border-[#C9A96E]/30 transition-all duration-400 overflow-hidden"
            >
              {/* Top tag */}
              <span
                className="self-start px-3 py-1 rounded-full text-[10px] tracking-[0.2em] uppercase text-[#C9A96E] border border-[#C9A96E]/30"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {r.tag}
              </span>

              {/* Icon */}
              <div className="text-[#C9A96E]">{r.icon}</div>

              {/* Text */}
              <div className="flex flex-col gap-3">
                <h3
                  className="text-[22px] font-light text-[#FAF7F2] leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {r.title}
                </h3>
                <p
                  className="text-[13px] leading-[1.8] text-[#FAF7F2]/55"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {r.description}
                </p>
              </div>

              {/* Bottom gold accent line */}
              <div className="mt-auto pt-4 border-t border-[#FAF7F2]/8">
                <div className="w-8 h-[1px] bg-[#C9A96E]/50 group-hover:w-16 transition-all duration-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
