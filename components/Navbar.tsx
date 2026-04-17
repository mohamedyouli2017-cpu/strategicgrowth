"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const { t, dir } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["services", "about", "cases", "process", "contact"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navLinks = [
    { key: "services", label: t.nav.services, href: "#services" },
    { key: "about", label: t.nav.about, href: "#about" },
    { key: "cases", label: t.nav.cases, href: "#cases" },
    { key: "process", label: t.nav.process, href: "#process" },
    { key: "contact", label: t.nav.contact, href: "#contact" },
  ];

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      dir={dir}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a1628]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1 focus:outline-none"
          >
            <span className="text-xl font-extrabold text-[#1e40af] tracking-tight">
              Nexus
            </span>
            <span className="text-xl font-normal text-white tracking-tight">
              Consulting
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(({ key, label, href }) => (
              <button
                key={key}
                onClick={() => handleNav(href)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === key
                    ? "text-[#0ea5e9]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle />
            <button
              onClick={() => handleNav("#contact")}
              className="bg-[#1e40af] hover:bg-[#1d3a9e] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
            >
              {t.nav.cta}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0a1628] border-t border-white/10 px-4 py-4 space-y-3">
          {navLinks.map(({ key, label, href }) => (
            <button
              key={key}
              onClick={() => handleNav(href)}
              className={`block w-full text-left text-base font-medium py-2 transition-colors duration-200 ${
                activeSection === key
                  ? "text-[#0ea5e9]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
          <div className="pt-2 pb-1">
            <LanguageToggle />
          </div>
          <button
            onClick={() => handleNav("#contact")}
            className="block w-full bg-[#1e40af] text-white text-sm font-semibold px-5 py-3 rounded-lg text-center"
          >
            {t.nav.cta}
          </button>
        </div>
      )}
    </header>
  );
}
