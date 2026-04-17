"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t, dir } = useLanguage();
  const year = new Date().getFullYear();

  const handleNav = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer dir={dir} className="bg-[#060e1a] border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-xl font-extrabold text-[#1e40af]">Nexus</span>
              <span className="text-xl font-normal text-white">Consulting</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/212669586001"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 hover:bg-[#25D366] rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              {t.footer.services}
            </h4>
            <ul className="space-y-3">
              {[
                { label: t.footer.links.strategy, id: "services" },
                { label: t.footer.links.digital, id: "services" },
                { label: t.footer.links.marketing, id: "services" },
                { label: t.footer.links.operations, id: "services" },
              ].map(({ label, id }) => (
                <li key={label}>
                  <button
                    onClick={() => handleNav(id)}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              {t.footer.company}
            </h4>
            <ul className="space-y-3">
              {[
                { label: t.footer.links.about, id: "about" },
                { label: t.footer.links.cases, id: "cases" },
                { label: t.footer.links.process, id: "process" },
                { label: t.footer.links.contact, id: "contact" },
              ].map(({ label, id }) => (
                <li key={label}>
                  <button
                    onClick={() => handleNav(id)}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} Nexus Consulting. {t.footer.rights}.
          </p>
          <p className="text-white/40 text-sm">
            {t.footer.builtBy}{" "}
            <a
              href="https://mdigitaldev-site.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0ea5e9] hover:text-white transition-colors font-semibold"
            >
              MDigitalDev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
