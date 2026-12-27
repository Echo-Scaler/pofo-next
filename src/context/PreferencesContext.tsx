'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { Language, PortfolioContent, portfolioByLocale } from '@/data';

export type PaletteMode = 'light' | 'dark';

interface PreferencesContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  palette: PaletteMode;
  setPalette: (palette: PaletteMode) => void;
  cyclePalette: () => void;
  content: PortfolioContent;
}

const STORAGE_LANG_KEY = 'kwy_portfolio_lang';
const STORAGE_PALETTE_KEY = 'kwy_portfolio_theme_v3';

function applyPaletteToDom(next: PaletteMode) {
  document.documentElement.setAttribute('data-palette', next);
  document.documentElement.classList.toggle('dark', next === 'dark');
}

const PreferencesContext = createContext<PreferencesContextValue | undefined>(undefined);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ja');
  const [palette, setPaletteState] = useState<PaletteMode>('light');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    const savedLang = window.localStorage.getItem(STORAGE_LANG_KEY);

    let initialLang: Language = 'ja';
    if (queryLang === 'en' || queryLang === 'ja') {
      initialLang = queryLang;
    } else if (savedLang === 'en' || savedLang === 'ja') {
      initialLang = savedLang;
    }
    setLanguageState(initialLang);
    document.documentElement.lang = initialLang;

    const savedPalette = window.localStorage.getItem(STORAGE_PALETTE_KEY);
    let initialPalette: PaletteMode = 'light';
    if (savedPalette === 'light' || savedPalette === 'dark') {
      initialPalette = savedPalette;
    }
    setPaletteState(initialPalette);
    applyPaletteToDom(initialPalette);
  }, []);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    document.documentElement.lang = nextLang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, nextLang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore private browsing storage issues
    }
  }, []);

  const setPalette = useCallback((next: PaletteMode) => {
    setPaletteState(next);
    applyPaletteToDom(next);
    try {
      window.localStorage.setItem(STORAGE_PALETTE_KEY, next);
    } catch {
      // Ignore storage issues
    }
  }, []);

  const cyclePalette = useCallback(() => {
    setPaletteState(prev => {
      const next: PaletteMode = prev === 'light' ? 'dark' : 'light';
      applyPaletteToDom(next);
      try {
        window.localStorage.setItem(STORAGE_PALETTE_KEY, next);
      } catch {
        // Ignore storage issues
      }
      return next;
    });
  }, []);

  const content = useMemo(() => portfolioByLocale[language], [language]);

  useEffect(() => {
    document.title = content.meta.title;
  }, [content.meta.title]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      palette,
      setPalette,
      cyclePalette,
      content,
    }),
    [language, setLanguage, palette, setPalette, cyclePalette, content],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return ctx;
}
