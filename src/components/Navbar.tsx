'use client';

import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

import { LanguageDropdown } from '@/components/LanguageDropdown';
import { usePreferences } from '@/context/PreferencesContext';

export function Navbar() {
  const { language, palette, cyclePalette, content } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: content.nav.about, href: '#overview' },
    { id: 'experience', label: content.nav.experience, href: '#experience' },
    { id: 'projects', label: content.nav.projects, href: '#projects' },
    { id: 'skills', label: content.nav.skills, href: '#skills' },
    { id: 'contact', label: content.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-800/80 bg-[#0f172a]/95 text-slate-100 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <a
          href="#overview"
          className="text-base font-bold tracking-tight text-white transition-colors hover:text-blue-400">
          K.Wai Yan
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map(item => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageDropdown />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={cyclePalette}
            aria-label={content.nav.themeToggleLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 transition-colors hover:border-slate-500 hover:text-white">
            {palette === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-200" aria-hidden="true" />
            )}
          </button>

          {/* Primary CV Link */}
          <Link
            href={`/cv?lang=${language}`}
            className="hidden min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 sm:inline-flex">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'ja' ? '職務経歴書' : 'Web CV'}</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? content.nav.closeMenu : content.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-white md:hidden">
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-slate-800 bg-[#0f172a] px-4 py-4 md:hidden">
          <ul className="space-y-1">
            {navItems.map(item => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[42px] items-center rounded-lg px-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-800 pt-3">
            <Link
              href={`/cv?lang=${language}`}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{content.nav.webCv}</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
