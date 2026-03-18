"use client";

import { useState, useEffect } from "react";
import { useLang } from "../context/LanguageContext";
import { t } from "../data/translations";

const LANGS = ["ko", "en", "ja"];

export default function Header() {
  const { lang, setLang } = useLang();
  const tr = t[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: tr.about, href: "#about" },
    { label: tr.projects, href: "#projects" },
    { label: tr.skills, href: "#skills" },
    { label: tr.contact, href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-tight"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="gradient-text">DEV</span>
          <span className="text-white/80">.portfolio</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}

          {/* Language switcher */}
          <div className="flex items-center gap-1 border border-white/15 rounded-full px-1.5 py-1">
            {LANGS.map((l, i) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  lang === l
                    ? "bg-violet-600 text-white"
                    : "text-white/40 hover:text-white/70"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
            className="text-sm px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white transition-colors"
          >
            {tr.hire}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0d0d0d]/95 backdrop-blur-md border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-white/70 hover:text-white text-sm py-1 transition-colors"
            >
              {link.label}
            </button>
          ))}
          {/* Language switcher mobile */}
          <div className="flex gap-2 pt-2 border-t border-white/10">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  lang === l
                    ? "border-violet-500 bg-violet-600 text-white"
                    : "border-white/15 text-white/40 hover:text-white/70"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
