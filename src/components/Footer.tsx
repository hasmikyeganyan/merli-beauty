"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#1E1208] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top row */}
        <div className="grid sm:grid-cols-3 gap-10 pb-12 border-b border-[#FAF7F2]/10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span
                className="text-2xl font-light tracking-[0.18em] text-[#FAF7F2]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                MERLI
              </span>
              <span
                className="text-[10px] tracking-[0.35em] text-[#C9A96E] uppercase"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Beauty
              </span>
            </div>
            <p
              className="text-[13px] leading-[1.8] text-[#FAF7F2]/45 max-w-xs"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              A luxury beauty studio where every detail is crafted with care.
              Glendale, California.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p
              className="text-[10px] tracking-[0.3em] uppercase text-[#C9A96E]"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Contact
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+17472318086"
                className="text-[13px] text-[#FAF7F2]/65 hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                (747) 231-8086
              </a>
              <address
                className="not-italic text-[13px] leading-[1.7] text-[#FAF7F2]/65"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                220 E Broadway Unit B<br />
                Glendale, CA 91205
              </address>
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-4">
            <p
              className="text-[10px] tracking-[0.3em] uppercase text-[#C9A96E]"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Connect
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/merlibeauty_/reels/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[13px] text-[#FAF7F2]/65 hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                @merlibeauty_
              </a>
              <a
                href="https://hayashat.com/business/merli-beauty-biz-54230"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[#FAF7F2]/65 hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Listed on{" "}
                <span className="underline underline-offset-4">Hayashat</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-[11px] text-[#FAF7F2]/30 tracking-[0.15em]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            © {new Date().getFullYear()} Merli Beauty. All rights reserved.
          </p>
          <p
            className="text-[11px] text-[#FAF7F2]/25 tracking-[0.1em]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Glendale, CA · Mon–Sun 9 AM – 5 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
