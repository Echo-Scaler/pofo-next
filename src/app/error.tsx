'use client';

import { AlertTriangle, RotateCcw } from 'lucide-react';
import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-status-danger-soft text-status-danger">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="mt-4 text-2xl font-bold text-ink">
        表示中にエラーが発生しました / Unexpected View Error
      </h1>
      <p className="mt-2 text-sm text-ink-secondary">
        一時的な描画エラーが発生しました。再読み込みをお試しいただくか、waiyan.toshima12@gmail.com までご連絡ください。
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>再試行する / Try Again</span>
      </button>
    </main>
  );
}
