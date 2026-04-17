"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LogoBar() {
  const { t } = useLanguage();
  const companies = t.logos.companies;
  // Duplicate for infinite scroll
  const doubled = [...companies, ...companies];

  return (
    <section className="bg-[#f4f6f9] py-10 overflow-hidden border-y border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <p className="text-xs font-bold tracking-widest text-[#6b7280] uppercase">
          {t.logos.title}
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {doubled.map((name, i) => (
            <div
              key={i}
              className="inline-flex items-center justify-center bg-white border border-[#e5e7eb] rounded-xl px-8 py-4 shadow-sm min-w-[160px]"
            >
              <span className="text-[#0a1628] font-bold text-sm tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
