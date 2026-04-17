"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TestimonialsSection() {
  const { t, dir } = useLanguage();
  const items = t.testimonials.items;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section className="py-24 bg-[#f4f6f9]" dir={dir}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-[#0ea5e9] uppercase mb-3"
          >
            {t.testimonials.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] mb-2"
          >
            {t.testimonials.title}
          </motion.h2>
          <p className="text-xs text-[#6b7280] italic mb-12">
            {t.testimonials.disclaimer}
          </p>
        </div>

        {/* Testimonial card */}
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-[#e5e7eb]"
            >
              <div className="text-6xl text-[#1e40af]/20 font-serif leading-none mb-4">
                &ldquo;
              </div>
              <p className="text-[#0a1628] text-lg sm:text-xl leading-relaxed mb-8 font-medium">
                {items[current].quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={items[current].avatar}
                    alt={items[current].author}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-bold text-[#0a1628]">
                    {items[current].author}
                  </p>
                  <p className="text-sm text-[#6b7280]">
                    {items[current].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-[#1e40af] w-6"
                  : "bg-[#e5e7eb] hover:bg-[#6b7280]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
