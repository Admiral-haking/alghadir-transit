"use client";
import { useState, useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";
import { navLinks, siteConfig } from "@/data/content";
import { useActiveSection } from "@/hooks/useScrollAnimation";
import { FaPhone } from "react-icons/fa";

/** هدر ثابت با نویگیشن، تشخیص سکشن فعال، و منوی موبایل همبرگری */
const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const handleClick = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
      document.addEventListener("keydown", esc);
      return () => {
        document.removeEventListener("keydown", esc);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* لوگو */}
        <div onClick={() => handleClick("hero")} className="cursor-pointer flex items-center gap-3 group">
          <div className="w-11 h-11 bg-gradient-to-br from-brand-700 to-brand-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:shadow-brand-500/30 transition-all group-hover:scale-105">
            غ
          </div>
          <span className={`text-2xl font-black transition-colors hidden sm:block ${scrolled ? "text-brand-800" : "text-white"}`}>
            {siteConfig.companyName}
          </span>
        </div>

        {/* نویگیشن دسکتاپ */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = active === item.id;
            return (
              <span
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`cursor-pointer px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  scrolled
                    ? isActive
                      ? "text-brand-700 bg-brand-50"
                      : "text-gray-700 hover:text-brand-600 hover:bg-brand-50/50"
                    : isActive
                      ? "text-white bg-white/15"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </span>
            );
          })}
        </nav>

        {/* دکمه تماس دسکتاپ */}
        <a
          href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
          className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all ${
            scrolled
              ? "bg-brand-700 text-white hover:bg-brand-800"
              : "bg-accent-400 text-brand-900 hover:bg-accent-300"
          }`}
        >
          <FaPhone className="text-xs" />
          <span>تماس فوری</span>
        </a>

        {/* دکمه همبرگر موبایل */}
        <button
          className={`md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
            scrolled ? "text-brand-800" : "text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={menuOpen}
        >
          <div className="relative w-6 h-5">
            <span className={`absolute top-0 right-0 w-full h-0.5 rounded-full transition-all duration-300 ${
              scrolled ? "bg-brand-800" : "bg-white"
            } ${menuOpen ? "rotate-45 top-2" : ""}`} />
            <span className={`absolute top-2 right-0 w-full h-0.5 rounded-full transition-all duration-300 ${
              scrolled ? "bg-brand-800" : "bg-white"
            } ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`absolute top-4 right-0 w-full h-0.5 rounded-full transition-all duration-300 ${
              scrolled ? "bg-brand-800" : "bg-white"
            } ${menuOpen ? "-rotate-45 top-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* منوی موبایل */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute top-0 left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl rounded-b-3xl animate-slide-up">
            <div className="flex flex-col py-6 px-4">
              {navLinks.map((item) => (
                <span
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`text-lg py-3 px-4 rounded-xl cursor-pointer transition-all ${
                    active === item.id
                      ? "bg-brand-50 text-brand-700 font-bold"
                      : "text-gray-700 hover:bg-gray-50 hover:text-brand-600"
                  }`}
                >
                  {item.label}
                  {active === item.id && <span className="mr-2 text-accent-500">●</span>}
                </span>
              ))}
              <hr className="my-4 border-gray-100" />
              <a
                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center justify-center gap-2 bg-brand-700 text-white py-3 px-6 rounded-xl font-bold text-center hover:bg-brand-800 transition-all"
              >
                <FaPhone />
                تماس فوری: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;