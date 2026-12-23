import React, { useState } from 'react';
import Image from 'next/image';
import projectsData from '../../data/projects';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const CATEGORIES = [
  'All',
  ...Array.from(new Set(projectsData.map((project) => project.category).filter(Boolean))),
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <article className="animate-fade-in pb-4 xl:pb-0">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary relative inline-block pb-4">
          Portfolio
          <span className="absolute bottom-0 left-0 w-10 h-1 bg-accent rounded-full"></span>
        </h2>
      </header>

      <section>
        <ul className="flex items-center gap-4 sm:gap-6 overflow-x-auto whitespace-nowrap text-text-secondary mb-8 pb-1" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <li key={category} role="presentation" className="flex-shrink-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-sm transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-accent font-medium'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>

        {filteredProjects.length === 0 ? (
          <div className="bg-[#2b2b2c]/40 border border-cardBorder rounded-xl p-8 text-center">
            <p className="text-text-secondary text-sm">
              No projects in <span className="text-accent font-medium">{selectedCategory}</span> yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="group"
              >
                <div className="relative rounded-xl overflow-hidden mb-5 bg-[#2b2b2c] border border-cardBorder aspect-[4/3] shadow-md">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  {/* Decorative hover overlay (visible links below handle keyboard & screen readers) */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute inset-0 bg-background/60 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="flex gap-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          className="w-12 h-12 bg-[#1c1c1d] hover:bg-accent hover:text-background text-accent rounded-xl flex items-center justify-center shadow-lg transform scale-50 group-hover:scale-100 transition-all duration-300 delay-75"
                          title="GitHub Repository"
                        >
                          <FiGithub className="w-5 h-5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          className="w-12 h-12 bg-[#1c1c1d] hover:bg-accent hover:text-background text-accent rounded-xl flex items-center justify-center shadow-lg transform scale-50 group-hover:scale-100 transition-all duration-300 delay-150"
                          title="Live Demo"
                        >
                          <FiExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-accent text-sm font-medium mb-3">{project.tags?.join(' • ') || project.category || 'Web Development'}</p>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Always-visible links for touch devices & keyboard accessibility */}
                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex items-center gap-4 text-sm">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors"
                      >
                        <FiGithub className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors"
                      >
                        <FiExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
