"use client";

import { useLang } from "../context/LanguageContext";
import { t } from "../data/translations";

export default function Hero() {
  const { lang } = useLang();
  const tr = t[lang].hero;

  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-blue-500/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative text-center max-w-3xl animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          {tr.badge}
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          {tr.greeting}
          <br />
          <span className="gradient-text">{tr.role}</span>
          <br />
          {tr.name}
        </h1>

        <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          {tr.desc1}
          <br />
          {tr.desc2}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => handleScroll("#projects")}
            className="px-8 py-3.5 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all hover:scale-105 text-sm"
          >
            {tr.cta_projects}
          </button>
          <button
            onClick={() => handleScroll("#contact")}
            className="px-8 py-3.5 rounded-full border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-medium transition-all hover:scale-105 text-sm"
          >
            {tr.cta_contact}
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs tracking-widest uppercase">{tr.scroll}</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
