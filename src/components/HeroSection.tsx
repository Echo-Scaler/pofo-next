'use client';

import { ArrowRight, Check, Copy, Download, FileText, Github, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useCallback, useState } from 'react';

import { usePreferences } from '@/context/PreferencesContext';

export function HeroSection() {
  const { content, language } = usePreferences();
  const { hero, contactSection } = content;
  const [copied, setCopied] = useState(false);

  const isJa = language === 'ja';

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contactSection.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${contactSection.email}`;
    }
  }, [contactSection.email]);

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b border-slate-800 bg-[#0f172a] py-14 text-slate-100 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left 8 Columns: Executive Dark Hero */}
          <div className="md:col-span-8">
            <p className="font-mono text-xs font-semibold text-blue-400 sm:text-sm">
              {hero.statusBadge}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {hero.name}
            </h1>
            <p className="mt-2 text-base font-medium text-slate-300 sm:text-lg">
              {isJa
                ? 'フルスタック / EC-CUBE / Drupal / AWS エンジニア'
                : 'Full-Stack, E-Commerce (EC-CUBE / Drupal) & Cloud Engineer'}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {hero.headline} {hero.leadParagraphs[0]}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/cv?lang=${language}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{hero.primaryCta}</span>
              </Link>

              <a
                href="/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf"
                download="Shokumukeirekisho_KyawWaiYan_202612.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/80 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800">
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white">
                <span>{hero.projectsCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Contact & GitHub Row */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>{isJa ? '千葉県' : 'Chiba, Japan'}</span>
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-white sm:text-sm">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>{contactSection.copiedEmailLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>waiyan.toshima12@gmail.com</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com/Echo-Scaler"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white">
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right 4 Columns: Clean Portrait Photo */}
          <div className="flex justify-start md:col-span-4 md:justify-end">
            <div className="relative h-56 w-56 overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-elevated sm:h-64 sm:w-64">
              <Image
                src="/images/profile.jpg"
                alt="Kyaw Wai Yan"
                fill
                sizes="256px"
                priority
                className="object-cover object-[50%_28%]"
              />
            </div>
          </div>
        </div>

        {/* Simple 4-Metric Bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-800 pt-8 sm:grid-cols-4">
          {hero.metrics.map((metric, idx) => (
            <div key={idx}>
              <p className="font-mono text-lg font-bold text-white tabular-nums sm:text-xl">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
