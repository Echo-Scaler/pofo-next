'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

import { usePreferences } from '@/context/PreferencesContext';
import { Language } from '@/data';

interface LanguageDropdownProps {
  options?: { value: Language; label: string }[];
}

const DEFAULT_OPTIONS: { value: Language; label: string }[] = [
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
];

export function LanguageDropdown({ options = DEFAULT_OPTIONS }: LanguageDropdownProps) {
  const { language, setLanguage, content } = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption = options.find(opt => opt.value === language) ?? options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={content.nav.languageToggleLabel}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-border-strong">
        <Globe className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        <span>{currentOption.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={content.nav.languageToggleLabel}
          className="absolute right-0 top-full z-50 mt-1.5 min-w-[150px] overflow-hidden rounded-lg border border-border-subtle bg-surface py-1 shadow-elevated">
          {options.map(option => {
            const selected = option.value === language;
            return (
              <li key={option.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  lang={option.value}
                  onClick={() => {
                    setLanguage(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-accent-soft text-accent-ink font-semibold'
                      : 'text-ink-secondary hover:bg-surface-elevated hover:text-ink'
                  }`}>
                  <span>{option.label}</span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
