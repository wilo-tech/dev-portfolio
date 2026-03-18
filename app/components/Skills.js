"use client";

import { useLang } from "../context/LanguageContext";
import { t } from "../data/translations";
import { skills } from "../data/projects";

const categories = [
  { key: "frontend", label: "Frontend", icon: "⬡", color: "text-blue-400 border-blue-500/20 bg-blue-500/10" },
  { key: "backend", label: "Backend", icon: "⚙", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" },
  { key: "devops", label: "DevOps", icon: "☁", color: "text-orange-400 border-orange-500/20 bg-orange-500/10" },
  { key: "tools", label: "Tools", icon: "◈", color: "text-violet-400 border-violet-500/20 bg-violet-500/10" },
];

export default function Skills() {
  const { lang } = useLang();
  const tr = t[lang].skills;

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-medium tracking-widest uppercase mb-4">
            {tr.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{tr.heading}</h2>
          <p className="text-white/40 text-lg">{tr.desc}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className={`text-xl w-9 h-9 flex items-center justify-center rounded-lg border ${cat.color}`}>
                  {cat.icon}
                </span>
                <span className="font-semibold text-white/80">{cat.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills[cat.key].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/60 font-mono hover:text-white hover:border-white/25 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
