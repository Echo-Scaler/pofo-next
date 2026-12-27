'use client';

import { GraduationCap } from 'lucide-react';
import React from 'react';

import { usePreferences } from '@/context/PreferencesContext';

export function ExperienceTimeline() {
  const { content } = usePreferences();
  const { experienceSection } = content;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-t border-border-subtle py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 id="experience-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {experienceSection.title}
        </h2>
        <p className="mt-2 text-sm text-ink-secondary sm:text-base">
          {experienceSection.subtitle}
        </p>

        {/* Clean Work Experience List */}
        <div className="mt-8 space-y-6">
          {experienceSection.items.map(job => {
            const allTech = [
              ...job.environment.stack,
              ...job.environment.db,
              ...job.environment.infra,
            ];

            return (
              <article
                key={job.id}
                className="rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold text-ink sm:text-xl">{job.company}</h3>
                    {job.isCurrent && (
                      <span className="rounded-full bg-status-success-soft px-2.5 py-0.5 text-xs font-semibold text-status-success">
                        {experienceSection.currentBadge}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
                    {job.period}
                  </span>
                </div>

                <p className="mt-1 text-sm font-semibold text-accent-ink">{job.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{job.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4">
                  {job.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {allTech.map(tech => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface-elevated px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary border border-border-subtle">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean 2-Column Education */}
        <div className="mt-12">
          <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
            <GraduationCap className="h-5 w-5 text-accent-ink" aria-hidden="true" />
            <span>{experienceSection.educationTitle}</span>
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {experienceSection.education.map(edu => (
              <div
                key={edu.id}
                className="rounded-xl border border-border-subtle bg-surface p-5 shadow-card">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {edu.period} · {edu.location}
                </p>
                <h4 className="mt-1 text-base font-bold text-ink">{edu.institution}</h4>
                <p className="text-sm font-medium text-accent-ink">{edu.degree}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
