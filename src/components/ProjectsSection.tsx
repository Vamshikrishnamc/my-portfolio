import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = ['All', 'AI & ML', 'Systems & SQL', 'Algorithms & Web'] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative w-full bg-surface-container-low/55 border-y border-outline-variant/25 py-20 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col gap-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-2 max-w-2xl">
            <span className="font-mono text-xs tracking-wider text-secondary">
              Applied Foundations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance">
              Featured Projects
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant">
              Hands-on academic and self-directed builds applying Python, C, SQL, and web
              fundamentals to real problems.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant/30 self-start md:self-auto shrink-0"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleProjects.map((project) => {
            const imgFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group rounded-xl bg-surface-container border border-outline-variant/30 overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-1 hover:border-primary-container/50"
              >
                <div>
                  {/* Project Visual Container (4:3) */}
                  <div className="relative aspect-[4/3] w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant/25">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-surface-container-lowest via-surface-container to-surface-container-high flex flex-col items-center justify-center gap-2 p-6 text-center">
                        <Layers className="w-8 h-8 text-primary-container" aria-hidden="true" />
                        <span className="font-mono text-xs text-on-surface-variant">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/75 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col gap-3">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
                      <span className="text-primary">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-on-surface tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Stack & Interactive Open Trigger */}
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                  <div className="font-mono text-xs text-secondary truncate">
                    {project.stack.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary-container hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded px-1.5 py-1"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
