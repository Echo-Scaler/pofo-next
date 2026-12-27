'use client';

import { ArrowLeft, Download, Palette, Printer } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { LanguageDropdown } from '@/components/LanguageDropdown';
import { usePreferences } from '@/context/PreferencesContext';

export default function PrintableCvPage() {
  const { language, palette, cyclePalette, content } = usePreferences();
  const { cvPage, experienceSection, skillsSection } = content;
  const { doc } = cvPage;

  return (
    <div className="min-h-screen bg-surface-muted/70 pb-16">
      {/* Top Action Toolbar (Hidden when printing to A4 PDF) */}
      <header className="no-print sticky top-0 z-40 border-b border-border-subtle bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href={`/?lang=${language}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-border-strong sm:text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{cvPage.backToPortfolio}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageDropdown
              options={[
                { value: 'ja', label: '日本語 (職務経歴書)' },
                { value: 'en', label: 'English (ATS CV)' },
              ]}
            />

            <button
              type="button"
              onClick={cyclePalette}
              aria-label={content.nav.themeToggleLabel}
              title={`Theme: ${palette}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 text-xs font-semibold text-ink-secondary hover:border-border-strong hover:text-ink">
              <Palette className="h-4 w-4 text-accent-ink" aria-hidden="true" />
              <span className="capitalize">{palette}</span>
            </button>

            <a
              href="/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf"
              download="Shokumukeirekisho_KyawWaiYan_202612.pdf"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted">
              <Download className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
              <span>{cvPage.downloadOriginalPdf}</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-sm transition-colors hover:bg-accent-hover">
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{cvPage.printButton}</span>
            </button>
          </div>
        </div>

        <div className="border-t border-border-subtle bg-accent-soft/50 px-4 py-1.5 text-center text-xs font-medium text-accent-ink">
          {cvPage.switchLangHint}
        </div>
      </header>

      {/* Printable A4 CV Sheet */}
      <main id="main-content" className="mx-auto mt-6 max-w-4xl px-4 sm:mt-8 sm:px-6">
        <article className="print-sheet rounded-2xl border border-border-subtle bg-surface p-6 text-ink shadow-elevated sm:p-10 lg:p-12">
          {/* Document Header */}
          <div className="border-b-2 border-ink pb-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <h1 className="text-2xl font-extrabold tracking-wide text-ink sm:text-3xl">
                {doc.documentTitle}
              </h1>
              <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {doc.asOfDate}
              </p>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xl font-bold text-ink">{doc.fullName}</p>
                <p className="mt-1 text-xs font-semibold text-accent-ink sm:text-sm">
                  {doc.roleHeadline}
                </p>
              </div>
              <div className="space-y-0.5 font-mono text-xs text-ink-secondary sm:text-right">
                <p>
                  {doc.location} · {doc.email}
                </p>
                <p>
                  {doc.website} · {doc.github.replace('https://', '')}
                </p>
              </div>
            </div>
          </div>

          {/* 1. Executive Summary / 職務要約 */}
          <section className="mt-7">
            <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
              ■ {cvPage.sections.summary}
            </h2>
            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {doc.executiveSummary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* 2. Core Competencies / 得意とする分野・スキル */}
          <section className="mt-8">
            <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
              ■ {cvPage.sections.competencies}
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {doc.coreCompetencies.map((item, idx) => (
                <li key={idx}>
                  <strong className="font-bold text-ink">・{item.area}：</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Technical Skills Table / PCスキル・テクニカルスキル */}
          <section className="mt-8">
            <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
              ■ {cvPage.sections.technicalSkills}
            </h2>
            <div className="mt-3 overflow-x-auto rounded-lg border border-border-subtle">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-elevated">
                    <th className="px-3.5 py-2.5 font-bold text-ink">
                      {skillsSection.tableHeaders.technology}
                    </th>
                    <th className="px-3.5 py-2.5 font-bold text-ink whitespace-nowrap">
                      {skillsSection.tableHeaders.experience}
                    </th>
                    <th className="px-3.5 py-2.5 font-bold text-ink">
                      {skillsSection.tableHeaders.capability}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {skillsSection.categories.map(cat =>
                    cat.items.map(skill => (
                      <tr key={`${cat.id}-${skill.name}`} className="print-avoid-break">
                        <td className="px-3.5 py-2 font-mono font-semibold text-ink">
                          {skill.name}
                        </td>
                        <td className="px-3.5 py-2 font-mono text-ink-secondary whitespace-nowrap tabular-nums">
                          {skill.experience}
                        </td>
                        <td className="px-3.5 py-2 text-ink-secondary">{skill.proficiencyNote}</td>
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Work History / 職務経歴 */}
          <section className="mt-8">
            <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
              ■ {cvPage.sections.workHistory}
            </h2>

            <div className="mt-4 space-y-6">
              {experienceSection.items.map(job => (
                <div
                  key={job.id}
                  className="print-avoid-break rounded-xl border border-border-subtle p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-1 border-b border-border-subtle pb-3 sm:flex-row sm:items-baseline">
                    <h3 className="text-sm font-bold text-ink sm:text-base">{job.company}</h3>
                    <p className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
                      {job.period} · {job.teamInfo}
                    </p>
                  </div>

                  <p className="mt-2.5 text-xs font-bold text-accent-ink sm:text-sm">
                    {job.role} — {job.projectTitle}
                  </p>

                  <p className="mt-2 text-xs text-ink-secondary">
                    <strong className="text-ink">【{experienceSection.phasesLabel}】</strong>{' '}
                    {job.phases.join(' ／ ')}
                  </p>

                  <div className="mt-3">
                    <p className="text-xs font-bold text-ink">
                      【{experienceSection.responsibilitiesLabel}】
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {job.responsibilities.map((resp, idx) => (
                        <li key={idx}>・{resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3">
                    <p className="text-xs font-bold text-ink">
                      【{experienceSection.initiativesLabel}】
                    </p>
                    <ul className="mt-1.5 space-y-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {job.initiatives.map((init, idx) => (
                        <li key={idx}>
                          <strong className="font-semibold text-ink">・{init.title}：</strong>
                          {init.description}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 border-t border-border-subtle pt-2.5 font-mono text-xs text-ink-secondary">
                    <strong className="font-sans text-ink">
                      【{experienceSection.environmentLabel}】
                    </strong>{' '}
                    OS: {job.environment.os.join(', ')} | Stack: {job.environment.stack.join(', ')}{' '}
                    | DB: {job.environment.db.join(', ')} | Infra: {job.environment.infra.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Education & Certifications */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="print-avoid-break">
              <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
                ■ {cvPage.sections.education}
              </h2>
              <ul className="mt-3 space-y-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {experienceSection.education.map(edu => (
                  <li key={edu.id}>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">{edu.period}</p>
                    <p className="font-bold text-ink">
                      {edu.institution} — {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs">{edu.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="print-avoid-break">
              <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
                ■ {cvPage.sections.certifications}
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {skillsSection.certifications.map(cert => (
                  <li key={cert.name} className="flex items-baseline gap-3">
                    <span className="w-20 shrink-0 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                      {cert.date}
                    </span>
                    <span className="font-semibold text-ink">{cert.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 6. Self-PR / 自己PR */}
          <section className="mt-8">
            <h2 className="border-l-4 border-accent pl-3 text-base font-bold text-ink sm:text-lg">
              ■ {cvPage.sections.selfPr}
            </h2>
            <div className="mt-3 space-y-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {doc.selfPr.map((pr, idx) => (
                <div key={idx} className="print-avoid-break">
                  <h3 className="font-bold text-ink">◆ {pr.title}</h3>
                  <p className="mt-1">{pr.body}</p>
                </div>
              ))}
            </div>

            {doc.closingNote && (
              <div className="mt-6 border-t border-border-subtle pt-4 text-right text-xs text-ink-secondary sm:text-sm">
                <p className="font-semibold text-ink">以上</p>
                <p className="mt-1 text-center">{doc.closingNote}</p>
              </div>
            )}
          </section>
        </article>
      </main>
    </div>
  );
}
