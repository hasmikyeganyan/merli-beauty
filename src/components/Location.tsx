"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const hours = [
  { day: "Monday", time: "9:00 AM – 5:00 PM" },
  { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 5:00 PM" },
  { day: "Thursday", time: "9:00 AM – 5:00 PM" },
  { day: "Friday", time: "9:00 AM – 5:00 PM" },
  { day: "Saturday", time: "9:00 AM – 5:00 PM" },
  { day: "Sunday", time: "9:00 AM – 5:00 PM" },
];

export default function Location() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section
      id="location"
      ref={ref}
      className="py-28 lg:py-36 bg-[#F5EDD8]/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14 lg:mb-18">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[11px] tracking-[0.4em] uppercase text-[#C9A96E]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Find Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-[42px] sm:text-[52px] leading-[1.1] font-light text-[#1E1208]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Location
            <br />
            <em className="not-italic text-[#C9A96E]">&amp; Hours</em>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl overflow-hidden shadow-xl shadow-[#1E1208]/10 h-[380px] lg:h-[460px]"
          >
            <iframe
              title="Merli Beauty location map"
              src="https://maps.google.com/maps?q=220+E+Broadway+Unit+B+Glendale+CA+91205&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            {/* Address & Phone */}
            <div className="flex flex-col gap-6 p-7 bg-[#FAF7F2] rounded-3xl shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="flex-none w-10 h-10 rounded-xl bg-[#EDE0D4] flex items-center justify-center text-[#C9A96E]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-[11px] tracking-[0.25em] uppercase text-[#8C7B6E] mb-1"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    Address
                  </p>
                  <address
                    className="not-italic text-[15px] leading-[1.7] text-[#1E1208]"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    220 E Broadway Unit B<br />
                    Glendale, CA 91205, USA
                  </address>
                </div>
              </div>

              <div className="w-full h-[1px] bg-[#EDE0D4]" />

              <div className="flex gap-4 items-start">
                <div className="flex-none w-10 h-10 rounded-xl bg-[#EDE0D4] flex items-center justify-center text-[#C9A96E]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.02l-2.2 2.17z" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-[11px] tracking-[0.25em] uppercase text-[#8C7B6E] mb-1"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+17472318086"
                    className="text-[15px] text-[#1E1208] hover:text-[#C9A96E] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    (747) 231-8086
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-7 bg-[#FAF7F2] rounded-3xl shadow-sm">
              <p
                className="text-[11px] tracking-[0.25em] uppercase text-[#8C7B6E] mb-5"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Hours of Operation
              </p>
              <ul className="flex flex-col gap-2">
                {hours.map((h) => {
                  const isToday = h.day === today;
                  return (
                    <li
                      key={h.day}
                      className={`flex justify-between items-center py-2 border-b border-[#EDE0D4]/60 last:border-0 ${
                        isToday ? "text-[#C9A96E]" : "text-[#1E1208]/75"
                      }`}
                    >
                      <span
                        className={`text-[13px] ${isToday ? "font-medium" : ""}`}
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        {h.day}
                        {isToday && (
                          <span className="ml-2 text-[9px] tracking-[0.2em] uppercase text-[#C9A96E] border border-[#C9A96E]/40 rounded-full px-2 py-0.5">
                            Today
                          </span>
                        )}
                      </span>
                      <span
                        className="text-[13px]"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        {h.time}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Amenities row */}
            <div className="flex flex-wrap gap-2">
              {["Credit Cards", "Contactless Pay", "Armenian Speaking"].map((a) => (
                <span
                  key={a}
                  className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#EDE0D4] text-[12px] tracking-[0.12em] text-[#8C7B6E]"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {a}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
