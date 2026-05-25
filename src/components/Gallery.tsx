"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const photos = [
  { src: "/images/2.jpg",  alt: "Merli Beauty" },
  { src: "/images/11.jpg", alt: "Merli Beauty" },
  { src: "/images/18.jpg", alt: "Merli Beauty" },
  { src: "/images/17.jpg", alt: "Merli Beauty" },
  { src: "/images/15.jpg", alt: "Merli Beauty" },
  { src: "/images/10.jpg", alt: "Merli Beauty" },
  { src: "/images/19.jpg", alt: "Merli Beauty" },
  { src: "/images/6.jpg",  alt: "Merli Beauty" },
  { src: "/images/9.jpg",  alt: "Merli Beauty" },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-28 lg:py-36 bg-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Our Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
            className="text-[42px] sm:text-[52px] leading-[1.1] font-light text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            An Editorial
            <br />
            <em className="not-italic text-[#C9A96E]">Gallery</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[15px] leading-[1.8] text-[#3D2B1A]/65 max-w-md"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Real results, real clients. Every photo tells a story of transformation.
          </motion.p>
        </div>

        {/* Desktop 3×3 grid — every cell equal, no gaps */}
        <div className="hidden lg:grid grid-cols-3 gap-4" style={{ gridAutoRows: "300px" }}>
          {photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1280px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-[#1E1208]/0 group-hover:bg-[#1E1208]/25 transition-all duration-500" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span
                  className="text-[11px] tracking-[0.25em] uppercase text-[#FAF7F2]/90"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {p.alt}
                </span>
              </div>
              <div className="absolute inset-0 rounded-2xl ring-1 ring-[#C9A96E]/0 group-hover:ring-[#C9A96E]/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Mobile 2-column grid */}
        <div className="lg:hidden grid grid-cols-2 gap-3">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.93 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07, duration: 0.7 }}
              className="group relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-[#1E1208]/0 group-hover:bg-[#1E1208]/20 transition-all duration-400" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex justify-center mt-12"
        >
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
            See More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
