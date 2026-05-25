"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.85, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 lg:py-36 bg-[#FAF7F2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Main image */}
          <div className="relative h-[480px] lg:h-[560px] rounded-3xl overflow-hidden shadow-2xl shadow-[#1E1208]/10">
            <Image
              src="/images/7.jpg"
              alt="Merli Beauty salon interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1208]/20 to-transparent" />
          </div>

          {/* Floating accent card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-8 -right-6 w-44 h-52 rounded-2xl overflow-hidden shadow-xl ring-4 ring-[#FAF7F2]"
          >
            <Image
              src="/images/8.jpg"
              alt="Merli Beauty detail"
              fill
              className="object-cover"
              sizes="176px"
            />
          </motion.div>

          {/* Decorative circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 1 }}
            className="absolute -top-8 -left-8 w-32 h-32 rounded-full border border-[#C9A96E]/25"
          />

          {/* Gold dot accent */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="absolute top-6 -left-3 w-6 h-6 rounded-full bg-[#C9A96E]/30"
          />
        </motion.div>

        {/* Text side */}
        <div className="flex flex-col gap-7">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Our Story
          </motion.p>

          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[42px] sm:text-[50px] leading-[1.1] font-light text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            A Modern Beauty
            <br />
            <em className="not-italic text-[#C9A96E]">Destination</em>
          </motion.h2>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="w-12 h-[1px] bg-[#C9A96E]"
          />

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[15px] leading-[1.9] text-[#3D2B1A]/70"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Merli Beauty was born from a passion for artistry and a belief that
            every person deserves to feel beautiful, confident, and seen. Nestled
            in the heart of Glendale, our studio blends modern techniques with a
            warm, intimate atmosphere that feels like home.
          </motion.p>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[15px] leading-[1.9] text-[#3D2B1A]/70"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            We proudly serve our beautiful Armenian-speaking community alongside
            clients from all walks of life — offering a space where language is
            never a barrier to feeling your absolute best.
          </motion.p>

          {/* Stats row */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-[#EDE0D4]"
          >
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "7", label: "Days a Week" },
              { value: "100%", label: "Dedicated" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span
                  className="text-3xl font-light text-[#C9A96E]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {s.value}
                </span>
                <span
                  className="text-[11px] tracking-[0.18em] uppercase text-[#8C7B6E]"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
