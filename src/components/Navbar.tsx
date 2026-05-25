"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 40));
  }, [scrollY]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[#FAF7F2]/90 shadow-sm border-b border-[#EDE0D4]/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3" aria-label="Merli Beauty">
          <Image
            src="/images/logo.png"
            alt="Merli Beauty"
            width={120}
            height={60}
            className="h-10 w-auto object-contain"
            priority
          />
          <span
            className="text-[18px] font-light tracking-[0.12em] text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Merli Beauty
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] tracking-[0.2em] uppercase text-[#3D2B1A]/80 hover:text-[#C9A96E] transition-colors duration-300"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+17472318086"
            className="ml-4 px-6 py-2.5 bg-[#1E1208] text-[#FAF7F2] text-[12px] tracking-[0.22em] uppercase rounded-full hover:bg-[#C9A96E] transition-colors duration-300"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Call Now
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[1.5px] w-6 bg-[#1E1208] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-[#1E1208] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-[#1E1208] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="overflow-hidden md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#EDE0D4]/60"
      >
        <nav className="flex flex-col items-center gap-6 py-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-[13px] tracking-[0.25em] uppercase text-[#1E1208]/80 hover:text-[#C9A96E] transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+17472318086"
            onClick={() => setMenuOpen(false)}
            className="px-8 py-3 bg-[#1E1208] text-[#FAF7F2] text-[12px] tracking-[0.22em] uppercase rounded-full"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Call Now
          </a>
        </nav>
      </motion.div>
    </motion.header>
  );
}
