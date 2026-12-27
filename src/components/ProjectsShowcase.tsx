'use client';

import { ArrowUpRight, Github, Lock } from 'lucide-react';
import Image from 'next/image';
import React, { useMemo, useState } from 'react';

import { usePreferences } from '@/context/PreferencesContext';
import { ProjectCategory } from '@/data';

const CATEGORIES: ProjectCategory[] = ['all', 'ecommerce-cms', 'saas-pos', 'api-knowledge'];

export function ProjectsShowcase() {
  const { content } = usePreferences();
  const { projectsSection } = content;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projectsSection.items;
    return projectsSection.items.filter(item => item.category === selectedCategory);
  }, [projectsSection.items, selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-surface-elevated/50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 id="projects-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {projectsSection.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {projectsSection.subtitle}
            </p>
          </div>
        </div>

        {/* Simple Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by domain"
          className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map(category => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-accent text-accent-fg'
                    : 'border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink'
                }`}>
                {projectsSection.filterLabels[category]}
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Project Cards */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-border-subtle bg-surface p-8 text-center">
            <p className="text-sm font-medium text-ink">{projectsSection.emptyStateTitle}</p>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-fg">
              {projectsSection.emptyStateAction}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map(project => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-card transition-shadow hover:shadow-elevated">
                <div>
                  {project.imageSrc && (
                    <div className="relative h-48 w-full overflow-hidden border-b border-border-subtle bg-surface-muted">
                      <Image
                        src={project.imageSrc}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="p-5 sm:p-6">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent-ink">
                        {project.badge}
                      </span>
                      <span className="text-xs text-ink-muted">{project.categoryLabel}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-ink">{project.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {project.description}
                    </p>

                    {project.highlights[0] && (
                      <p className="mt-3 rounded-lg border border-border-subtle bg-surface-elevated px-3 py-2 text-xs font-medium text-ink-secondary">
                        {project.highlights[0]}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map(tech => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-xs font-medium text-ink-secondary">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle bg-surface-elevated/40 px-5 py-3.5 sm:px-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover">
                      <span>{projectsSection.liveDemoLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted">
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{projectsSection.sourceCodeLabel}</span>
                    </a>
                  ) : (
                    project.isPrivateRepo && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{projectsSection.privateRepoLabel}</span>
                      </span>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
