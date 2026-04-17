"use client";

import { motion, Variants } from "framer-motion";
import { BarChart3, Monitor, TrendingUp, Users, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BarChart3,
  Monitor,
  TrendingUp,
  Users,
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function ServicesSection() {
  const { t, dir } = useLanguage();

  return (
    <section id="services" dir={dir} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-widest text-[#0ea5e9] uppercase mb-3"
          >
            {t.services.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] mb-4"
          >
            {t.services.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-[#6b7280] max-w-2xl mx-auto"
          >
            {t.services.subtitle}
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.services.items.map((service, i) => {
            const Icon = iconMap[service.icon] ?? BarChart3;
            return (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="group bg-white border border-[#e5e7eb] rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 hover:border-[#1e40af] transition-all duration-300 border-l-4 hover:border-l-[#1e40af]"
                style={{ borderLeftColor: "transparent" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderLeftColor = "#1e40af")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderLeftColor = "transparent")
                }
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1e40af]/10 p-3 rounded-xl group-hover:bg-[#1e40af]/20 transition-colors">
                    <Icon size={24} className="text-[#1e40af]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0a1628]">
                    {service.title}
                  </h3>
                </div>
                <p className="text-[#6b7280] leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-[#0a1628]">
                      <Check size={16} className="text-[#0ea5e9] flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
