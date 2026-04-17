"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CaseStudiesSection() {
  const { t, dir } = useLanguage();

  return (
    <section id="cases" dir={dir} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-[#0ea5e9] uppercase mb-3"
          >
            {t.cases.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] mb-4"
          >
            {t.cases.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-[#6b7280] mb-2"
          >
            {t.cases.subtitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs text-[#6b7280] italic"
          >
            {t.cases.disclaimer}
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {t.cases.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="bg-[#1e40af]/10 text-[#1e40af] text-xs font-bold px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0a1628] mb-1">
                {item.title}
              </h3>
              <p className="text-[#0ea5e9] font-bold text-lg mb-3">
                {item.result}
              </p>
              <p className="text-[#6b7280] text-sm leading-relaxed mb-6 flex-1">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {item.metrics.map((m, j) => (
                  <div
                    key={j}
                    className="bg-[#f4f6f9] rounded-lg px-3 py-2 text-center flex-1 min-w-[80px]"
                  >
                    <p className="text-[#0a1628] font-extrabold text-sm">
                      {m.value}
                    </p>
                    <p className="text-[#6b7280] text-xs mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
