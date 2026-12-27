import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-bold text-accent-ink">404 · Page Not Found</p>
      <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
        お探しのページが見つかりませんでした
      </h1>
      <p className="mt-2 text-sm text-ink-secondary">
        The requested URL does not exist or may have moved. Return to the main bilingual portfolio or open the printable Web CV.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>ポートフォリオへ戻る / Home</span>
        </Link>
        <Link
          href="/cv"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted">
          <FileText className="h-4 w-4 text-accent-ink" aria-hidden="true" />
          <span>職務経歴書 / Web CV</span>
        </Link>
      </div>
    </main>
  );
}
