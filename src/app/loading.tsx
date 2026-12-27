import React from 'react';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <span className="sr-only">読み込み中 / Loading portfolio...</span>
      <div className="h-12 w-full rounded-lg border border-border-subtle bg-surface-elevated" />
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          <div className="h-5 w-56 rounded bg-surface-muted" />
          <div className="h-10 w-3/4 rounded-lg bg-surface-muted" />
          <div className="h-20 w-full rounded-lg bg-surface-muted" />
        </div>
        <div className="h-56 w-56 rounded-2xl border border-border-subtle bg-surface-elevated md:col-span-4" />
      </div>
    </div>
  );
}
