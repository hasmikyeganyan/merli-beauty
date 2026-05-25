"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const collageImages = [
  { src: "/images/1.jpg",  rotate: "-6deg", x: "-5%", y: "8%",  w: 220, h: 280 },
  { src: "/images/3.jpg",  rotate: "4deg",  x: "48%", y: "-4%", w: 190, h: 240 },
  { src: "/images/4.jpg",  rotate: "-3deg", x: "22%", y: "30%", w: 200, h: 260 },
  { src: "/images/12.jpg", rotate: "7deg",  x: "68%", y: "25%", w: 175, h: 220 },
  { src: "/images/9.jpg",  rotate: "-2deg", x: "5%",  y: "58%", w: 180, h: 230 },
  { src: "/images/16.jpg", rotate: "5deg",  x: "55%", y: "58%", w: 170, h: 215 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#FAF7F2]">
      {/* Background soft gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-l from-[#F5EDD8]/70 via-[#EDE0D4]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#F0D6CF]/30 blur-3xl" />
        <div className="absolute top-20 left-[30%] w-48 h-48 rounded-full bg-[#C9A96E]/10 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-16 lg:pt-32 lg:pb-20 grid lg:grid-cols-2 gap-12 lg:gap-6 items-center w-full">
        {/* Left — text */}
        <div className="flex flex-col gap-7 max-w-xl">
          {/* Eyebrow */}
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Glendale, California
          </motion.p>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[52px] sm:text-[64px] lg:text-[72px] leading-[1.05] font-light text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Where Beauty
            <br />
            <em className="not-italic text-[#C9A96E]">Becomes</em>
            <br />
            an Art Form
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[15px] leading-[1.8] text-[#3D2B1A]/70 max-w-md"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            A refined beauty studio where every visit is a curated experience.
            Expert hands, elevated craft, and an unwavering commitment to
            making you feel extraordinary.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="tel:+17472318086"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#1E1208] text-[#FAF7F2] text-[12px] tracking-[0.25em] uppercase rounded-full hover:bg-[#C9A96E] transition-all duration-300 shadow-lg shadow-[#1E1208]/15"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.02l-2.2 2.17z" />
              </svg>
              Call Now
            </a>
            <a
              href="https://www.instagram.com/merlibeauty_/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#C9A96E] text-[#C9A96E] text-[12px] tracking-[0.25em] uppercase rounded-full hover:bg-[#C9A96E] hover:text-[#FAF7F2] transition-all duration-300"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              View Instagram
            </a>
          </motion.div>
        </div>

        {/* Right — image collage */}
        <div className="relative hidden lg:block h-[540px]">
          {collageImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.88, rotate: img.rotate }}
              animate={{ opacity: 1, scale: 1, rotate: img.rotate }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.06, zIndex: 20 }}
              className="absolute rounded-2xl overflow-hidden shadow-xl cursor-pointer"
              style={{
                left: img.x,
                top: img.y,
                width: img.w,
                height: img.h,
                rotate: img.rotate,
              }}
            >
              <Image
                src={img.src}
                alt={`Merli Beauty work ${i + 1}`}
                fill
                className="object-cover"
                sizes="220px"
              />
              {/* Subtle gold border shimmer */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-[#C9A96E]/20" />
            </motion.div>
          ))}

          {/* Floating decorative shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
            className="absolute bottom-8 right-4 w-28 h-28 rounded-full border border-[#C9A96E]/30"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute top-12 left-4 w-16 h-16 rounded-full bg-[#F0D6CF]/50"
          />
        </div>

        {/* Mobile image strip */}
        <div className="flex lg:hidden gap-3 overflow-x-auto pb-2 -mx-6 px-6 snap-x snap-mandatory">
          {collageImages.slice(0, 4).map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.7 }}
              className="relative flex-none w-44 h-56 rounded-2xl overflow-hidden shadow-lg snap-start"
            >
              <Image
                src={img.src}
                alt={`Merli Beauty ${i + 1}`}
                fill
                className="object-cover"
                sizes="176px"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E]"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-[#C9A96E] to-transparent"
        />
      </motion.div>
    </section>
  );
}
