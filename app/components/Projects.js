"use client";

import { useLang } from "../context/LanguageContext";
import { t } from "../data/translations";
import { projects } from "../data/projects";

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ProjectCard({ project, tr, lang }) {
  const isFeatured = project.featured;
  const statusMap = { done: tr.status.done, live: tr.status.live, wip: tr.status.wip };
  const statusColor = {
    live: "bg-emerald-500/15 text-emerald-400",
    wip: "bg-amber-500/15 text-amber-400",
    done: "bg-white/10 text-white/50",
  };

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
        isFeatured
          ? "bg-gradient-to-b from-violet-950/60 to-[#0d0d0d] border-violet-500/50 shadow-[0_0_40px_rgba(139,92,246,0.2)]"
          : "bg-white/[0.03] border-white/10 hover:border-white/20"
      }`}
    >
      {isFeatured && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-semibold whitespace-nowrap">
            {tr.featured_badge}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <span className="text-xs text-white/40 font-mono">{project.period}</span>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[project.status]}`}>
          {statusMap[project.status]}
        </span>
      </div>

      <div className="mb-1">
        <span className="text-xs uppercase tracking-widest text-white/30 font-medium">
          {project.subtitle[lang]}
        </span>
      </div>
      <h3 className={`text-2xl font-bold mb-3 ${isFeatured ? "gradient-text" : "text-white"}`}>
        {project.title[lang]}
      </h3>
      <p className="text-white/50 text-sm leading-relaxed mb-6">{project.description[lang]}</p>

      <div className="h-px bg-white/10 mb-6" />

      <ul className="space-y-2.5 flex-1 mb-8">
        {project.features[lang].map((feat) => (
          <li key={feat} className="flex items-start gap-2.5 text-sm text-white/70">
            <CheckIcon />
            {feat}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className={`text-xs px-2.5 py-1 rounded-md font-mono ${
              isFeatured
                ? "bg-violet-500/20 text-violet-300 border border-violet-500/20"
                : "bg-white/5 text-white/50 border border-white/10"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
            isFeatured
              ? "bg-violet-600 hover:bg-violet-500 text-white"
              : "border border-white/15 hover:border-white/30 text-white/60 hover:text-white"
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          {tr.view_code}
        </a>
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border border-white/15 hover:border-white/30 text-white/60 hover:text-white transition-all"
        >
          {tr.live_demo}
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const tr = t[lang].projects;

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-medium tracking-widest uppercase mb-4">
            {tr.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{tr.heading}</h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">{tr.desc}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} tr={tr} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
