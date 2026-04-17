"use client";

import { motion, Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HeroSection() {
  const { t, dir } = useLanguage();

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      dir={dir}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a1628]"
    >
      {/* Geometric background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#1e40af]/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#0ea5e9]/15 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 bg-[#1e40af]/30 border border-[#1e40af]/50 text-[#0ea5e9] text-xs font-semibold tracking-widest px-4 py-2 rounded-full mb-8"
        >
          {t.hero.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white leading-tight mb-6"
        >
          {t.hero.headline}{" "}
          <span className="text-[#0ea5e9]">{t.hero.headlineAccent}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <button
            onClick={() => handleScroll("contact")}
            className="bg-white text-[#0a1628] font-bold px-8 py-4 rounded-lg text-base hover:bg-[#f4f6f9] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {t.hero.cta1}
          </button>
          <button
            onClick={() => handleScroll("services")}
            className="border-2 border-white/40 text-white font-bold px-8 py-4 rounded-lg text-base hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            {t.hero.cta2}
          </button>
        </motion.div>

        {/* Trusted by */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-white/50 text-sm">{t.hero.trustedBy}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {t.logos.companies.map((name) => (
              <span
                key={name}
                className="bg-white/10 border border-white/20 text-white/70 text-xs font-semibold px-4 py-2 rounded-full"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 1.2, duration: 0.6 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={28} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
