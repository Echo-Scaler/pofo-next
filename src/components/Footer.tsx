'use client';

import { ArrowUp, FileText, Github, Mail } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { usePreferences } from '@/context/PreferencesContext';

export function Footer() {
  const { content, language } = usePreferences();

  return (
    <footer className="no-print border-t border-border-subtle bg-surface py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-bold text-ink">Kyaw Wai Yan</p>
          <p className="mt-1 text-xs text-ink-muted">{content.footer.tagline}</p>
          <p className="mt-2 text-xs text-ink-muted">{content.footer.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/cv?lang=${language}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-border-strong">
            <FileText className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
            <span>{content.nav.webCv}</span>
          </Link>

          <a
            href="https://github.com/Echo-Scaler"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (@Echo-Scaler)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-ink-secondary transition-colors hover:border-border-strong hover:text-ink">
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="mailto:waiyan.toshima12@gmail.com"
            aria-label="Email waiyan.toshima12@gmail.com"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-ink-secondary transition-colors hover:border-border-strong hover:text-ink">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#overview"
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink">
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
