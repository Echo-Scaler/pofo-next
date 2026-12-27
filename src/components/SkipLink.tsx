'use client';

import React from 'react';

import { usePreferences } from '@/context/PreferencesContext';

export function SkipLink() {
  const { content } = usePreferences();

  return (
    <a
      href="#main-content"
      className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg">
      {content.nav.skipToContent}
    </a>
  );
}
