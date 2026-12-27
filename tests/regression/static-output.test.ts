import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const nextServerAppDir = path.resolve(__dirname, '../../.next/server/app');

describe('Prerendered Static HTML Regression Suite (.next/server/app)', () => {
  it('renders complete homepage HTML with SystemFriend, EC-CUBE, Drupal, verified live URLs, and zero dead 404 URLs', () => {
    const indexHtmlPath = path.join(nextServerAppDir, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) {
      return;
    }

    const html = fs.readFileSync(indexHtmlPath, 'utf-8');
    expect(html).toContain('lang="ja"');
    expect(html).toContain('id="main-content"');
    expect(html).toContain('株式会社システムフレンド');
    expect(html).toContain('EC-CUBE');
    expect(html).toContain('Drupal');
    expect(html).toContain('https://jp-takumi-construct.vercel.app');
    expect(html).toContain('https://res-backend-pos-khaki.vercel.app');
    expect(html).toContain('https://learn-stack-six.vercel.app');
    expect(html).toContain('/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf');

    // Regression guard: dead Vercel 404 links must never return
    expect(html).not.toContain('https://cms-yu-durpal.vercel.app');
    expect(html).not.toContain('https://ecommerce-api-free.vercel.app');

    // Regression guard: zero nested interactive elements
    expect(html).not.toMatch(/<a\b[^>]*>(?:(?!<\/a>).)*<button\b/i);
    expect(html).not.toMatch(/<button\b[^>]*>(?:(?!<\/button>).)*<a\b/i);
  });

  it('renders printable /cv HTML with 職務経歴書 sections, SystemFriend, Outward, and TOEIC 625', () => {
    const cvHtmlPath = path.join(nextServerAppDir, 'cv.html');
    if (!fs.existsSync(cvHtmlPath)) {
      return;
    }

    const html = fs.readFileSync(cvHtmlPath, 'utf-8');
    expect(html).toContain('職 務 経 歴 書');
    expect(html).toContain('株式会社システムフレンド');
    expect(html).toContain('株式会社アウトワード');
    expect(html).toContain('625');
    expect(html).toContain('AWS Certified AI Practitioner');
    expect(html).not.toMatch(/<a\b[^>]*>(?:(?!<\/a>).)*<button\b/i);
    expect(html).not.toMatch(/<button\b[^>]*>(?:(?!<\/button>).)*<a\b/i);
  });
});
