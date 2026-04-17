"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ProcessSection() {
  const { t, dir } = useLanguage();

  return (
    <section id="process" dir={dir} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-[#0ea5e9] uppercase mb-3"
          >
            {t.process.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] mb-4"
          >
            {t.process.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-[#6b7280] max-w-2xl mx-auto"
          >
            {t.process.subtitle}
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-[#e5e7eb] z-0" />

          {t.process.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative z-10 flex flex-col items-center text-center px-4 mb-8 md:mb-0"
            >
              {/* Number circle */}
              <div className="w-20 h-20 rounded-full bg-[#0a1628] border-4 border-white shadow-lg flex items-center justify-center mb-6">
                <span className="text-[#f59e0b] font-extrabold text-2xl">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0a1628] mb-3">
                {step.title}
              </h3>
              <p className="text-[#6b7280] text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
