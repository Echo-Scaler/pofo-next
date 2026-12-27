import './globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Noto_Sans_JP } from 'next/font/google';
import React from 'react';

import { SkipLink } from '@/components/SkipLink';
import { PreferencesProvider } from '@/context/PreferencesContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans-ui',
  display: 'swap',
});

const notoSansJp = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-jp',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono-tech',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kwaiyan.it.com'),
  title: {
    default: 'チョ ウエイ ヤン (Kyaw Wai Yan) | Full-Stack, EC-CUBE, Drupal & AWS Engineer',
    template: '%s | Kyaw Wai Yan',
  },
  description:
    '株式会社システムフレンド在籍。PHP (EC-CUBE / Symfony, Laravel, Drupal) を軸とした商用EC・SaaS・CMS開発およびAWS / Docker / Linuxインフラ運用エンジニア チョ ウエイ ヤン (Kyaw Wai Yan) の日英バイリンガル・ポートフォリオ。',
  keywords: [
    'Kyaw Wai Yan',
    'チョ ウエイ ヤン',
    'K.Wai Yan',
    'EC-CUBE',
    'Symfony',
    'Drupal',
    'Laravel',
    'PHP Engineer Japan',
    'AWS',
    'Docker',
    'Full-Stack Engineer',
    'Bridge SE',
    '株式会社システムフレンド',
    'SystemFriend',
  ],
  authors: [{ name: 'Kyaw Wai Yan', url: 'https://www.kwaiyan.it.com' }],
  alternates: {
    canonical: '/',
    languages: {
      'ja-JP': '/?lang=ja',
      'en-US': '/?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://www.kwaiyan.it.com',
    siteName: 'Kyaw Wai Yan Portfolio',
    title: 'チョ ウエイ ヤン (Kyaw Wai Yan) | Full-Stack, EC-CUBE, Drupal & AWS Engineer',
    description:
      'Bilingual (Japanese & English) engineering portfolio showcasing commercial E-Commerce (EC-CUBE / Symfony), Drupal CMS, Multi-Tenant Laravel SaaS, and AWS / Docker infrastructure.',
    locale: 'ja_JP',
    alternateLocale: ['en_US'],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = `${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="ja" className={fontVars} suppressHydrationWarning>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-accent/15 selection:text-ink">
        <PreferencesProvider>
          <SkipLink />
          {children}
        </PreferencesProvider>
      </body>
    </html>
  );
}
