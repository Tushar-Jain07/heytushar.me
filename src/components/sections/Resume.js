import React from 'react';
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiC,
  SiCplusplus,
} from 'react-icons/si';
import { FaDatabase, FaJava, FaServer } from 'react-icons/fa';
import { skillCategories } from '../../data/skills';

const SKILL_META = {
  JavaScript:  { icon: SiJavascript,  color: '#f7df1e' },
  TypeScript:  { icon: SiTypescript,  color: '#58a6ff' },
  Python:      { icon: SiPython,      color: '#6bb8f0' },
  C:           { icon: SiC,           color: '#cbd5e1' },
  'C++':       { icon: SiCplusplus,   color: '#6fa8ff' },
  Java:        { icon: FaJava,        color: '#f8a84b' },
  React:       { icon: SiReact,       color: '#61dafb' },
  'Next.js':   { icon: SiNextdotjs,   color: '#fafafa' },
  TailwindCSS: { icon: SiTailwindcss, color: '#38bdf8', label: 'Tailwind CSS' },
  'Node.js':   { icon: SiNodedotjs,   color: '#80cc6e' },
  'REST APIs': { icon: FaServer,      color: '#ffdb70' },
  SQL:         { icon: FaDatabase,    color: '#ffdb70' },
  MongoDB:     { icon: SiMongodb,     color: '#5ec96e' },
  PostgreSQL:  { icon: SiPostgresql,  color: '#7ab0f5' },
  Git:         { icon: SiGit,         color: '#f56c4d' },
};

export default function Resume() {
  return (
    <article className="animate-fade-in pb-24 xl:pb-0">

      {/* Page heading */}
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary relative inline-block pb-4">
          Resume
          <span className="absolute bottom-0 left-0 w-10 h-1 bg-accent rounded-full" />
        </h2>
      </header>

      {/* Resume Download Button */}
      <div className="mb-10 flex justify-center">
        <a
          href="/Tushar_Jain_Resume.pdf"
          download
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 28px',
            borderRadius: '999px',
            background: 'rgba(30,30,32,0.85)',
            border: '1.5px solid rgba(240,192,64,0.35)',
            boxShadow: '0 0 18px 0 rgba(240,192,64,0.10)',
            color: '#f0c040',
            fontWeight: 600,
            fontSize: '0.95rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'border-color 0.25s, box-shadow 0.25s, background 0.25s',
            cursor: 'pointer',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(240,192,64,0.75)';
            e.currentTarget.style.boxShadow = '0 0 28px 2px rgba(240,192,64,0.22)';
            e.currentTarget.style.background = 'rgba(240,192,64,0.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(240,192,64,0.35)';
            e.currentTarget.style.boxShadow = '0 0 18px 0 rgba(240,192,64,0.10)';
            e.currentTarget.style.background = 'rgba(30,30,32,0.85)';
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3" />
            <polyline points="8 12 12 16 16 12" />
            <line x1="12" y1="16" x2="12" y2="3" />
          </svg>
          Get My Resume
        </a>
      </div>

      {/* Education Section */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'rgba(240,192,64,0.12)',
              border: '1px solid rgba(240,192,64,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f0c040"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-text-primary">Education</h3>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col items-center pt-1">
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#f0c040',
                flexShrink: 0,
                marginTop: '4px',
              }}
            />
          </div>
          <div>
            <p className="text-text-primary font-bold text-base leading-snug">
              Sardar Vallabhbhai Global University
            </p>
            <p style={{ color: '#f0c040', fontSize: '0.875rem', margin: '4px 0 8px' }}>
              Aug 2024 — June 2028
            </p>
            <p className="text-text-secondary text-sm leading-relaxed">
              Bachelor of Technology in Computer Science with a strong focus on full
              stack development, algorithms, and software engineering principles.
            </p>
          </div>
        </div>
      </section>

      {/* My Skills Section */}
      <section>
        <h3 className="text-xl font-bold text-text-primary mb-6">My Skills</h3>
        <div className="space-y-6">
          {skillCategories.map((category) => (
            <div key={category.name}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                {category.name}
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {category.items.map((skill) => {
                  const meta = SKILL_META[skill] || { icon: FaServer, color: '#ffdb70' };
                  const Icon = meta.icon;
                  const displayLabel = meta.label || skill;
                  return (
                    <div
                      key={skill}
                      className="group bg-[#2b2b2c]/60 border border-cardBorder rounded-2xl p-3 flex flex-col items-center justify-start gap-2 hover:border-accent/40 hover:bg-[#2b2b2c] transition-all duration-300 cursor-default"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/10 shadow-inner"
                        style={{ color: meta.color }}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-text-secondary text-[11px] sm:text-xs text-center leading-tight whitespace-nowrap group-hover:text-text-primary transition-colors">
                        {displayLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
