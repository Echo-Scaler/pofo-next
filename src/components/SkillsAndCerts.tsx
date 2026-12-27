'use client';

import { Award } from 'lucide-react';
import React from 'react';

import { usePreferences } from '@/context/PreferencesContext';

export function SkillsAndCerts() {
  const { content } = usePreferences();
  const { skillsSection } = content;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-border-subtle py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 id="skills-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {skillsSection.title}
        </h2>
        <p className="mt-2 text-sm text-ink-secondary sm:text-base">{skillsSection.subtitle}</p>

        {/* Clean 2x2 Skills Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillsSection.categories.map(group => (
            <div
              key={group.id}
              className="rounded-xl border border-border-subtle bg-surface p-5 shadow-card">
              <h3 className="border-b border-border-subtle pb-3 text-sm font-bold text-ink sm:text-base">
                {group.category}
              </h3>
              <dl className="mt-3 divide-y divide-border-subtle">
                {group.items.map(skill => (
                  <div key={skill.name} className="py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-mono text-xs font-bold text-ink sm:text-sm">
                        {skill.name}
                      </dt>
                      <dd className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs font-semibold text-accent-ink tabular-nums">
                        {skill.experience}
                      </dd>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {skill.proficiencyNote}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Clean Certifications Row */}
        <div className="mt-12">
          <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
            <Award className="h-5 w-5 text-accent-ink" aria-hidden="true" />
            <span>{skillsSection.certificationsTitle}</span>
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skillsSection.certifications.map(cert => (
              <div
                key={cert.name}
                className="rounded-xl border border-border-subtle bg-surface p-4 shadow-card">
                <span className="font-mono text-xs text-ink-muted tabular-nums">{cert.date}</span>
                <p className="mt-1.5 text-sm font-bold leading-snug text-ink">{cert.name}</p>
                <p className="mt-2 text-xs text-ink-muted">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
