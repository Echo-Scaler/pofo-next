import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { portfolioByLocale, portfolioEn, portfolioJa } from '../../src/data';

describe('Bilingual Portfolio & Upgraded CV Data Integrity', () => {
  it('exposes both Japanese (ja) and English (en) locales with matching structural parity', () => {
    expect(portfolioByLocale.ja.locale).toBe('ja');
    expect(portfolioByLocale.en.locale).toBe('en');

    expect(portfolioJa.strengthsSection.pillars.map(p => p.id)).toEqual(
      portfolioEn.strengthsSection.pillars.map(p => p.id),
    );
    expect(portfolioJa.experienceSection.items.map(i => i.id)).toEqual(
      portfolioEn.experienceSection.items.map(i => i.id),
    );
    expect(portfolioJa.experienceSection.education.map(e => e.id)).toEqual(
      portfolioEn.experienceSection.education.map(e => e.id),
    );
    expect(portfolioJa.projectsSection.items.map(p => p.id)).toEqual(
      portfolioEn.projectsSection.items.map(p => p.id),
    );
    expect(portfolioJa.skillsSection.categories.map(c => c.id)).toEqual(
      portfolioEn.skillsSection.categories.map(c => c.id),
    );
    expect(portfolioJa.skillsSection.certifications.length).toBe(4);
    expect(portfolioEn.skillsSection.certifications.length).toBe(4);
  });

  it('places SystemFriend Inc. (August 2026 – Present) first as the current employer with EC-CUBE, Symfony, Drupal, and AWS', () => {
    const currentJa = portfolioJa.experienceSection.items[0];
    const currentEn = portfolioEn.experienceSection.items[0];

    expect(currentJa.id).toBe('systemfriend');
    expect(currentJa.isCurrent).toBe(true);
    expect(currentJa.company).toContain('システムフレンド');
    expect(currentJa.period).toContain('2026年8月');
    expect(currentJa.environment.stack).toEqual(
      expect.arrayContaining(['PHP', 'EC-CUBE', 'Symfony', 'Drupal']),
    );
    expect(currentJa.environment.infra).toEqual(
      expect.arrayContaining(['AWS', 'Linux', 'Docker']),
    );

    expect(currentEn.id).toBe('systemfriend');
    expect(currentEn.isCurrent).toBe(true);
    expect(currentEn.company).toContain('SystemFriend');
    expect(currentEn.period).toContain('August 2026');
    expect(currentEn.environment.stack).toEqual(
      expect.arrayContaining(['PHP', 'EC-CUBE', 'Symfony', 'Drupal']),
    );
  });

  it('includes updated December 2026 certifications including TOEIC 625, AWS Certified AI Practitioner, and JLPT N2', () => {
    const jaCertsText = portfolioJa.skillsSection.certifications.map(c => c.name).join(' | ');
    const enCertsText = portfolioEn.skillsSection.certifications.map(c => c.name).join(' | ');

    expect(jaCertsText).toContain('625');
    expect(jaCertsText).toContain('AWS Certified AI Practitioner');
    expect(jaCertsText).toContain('N2');

    expect(enCertsText).toContain('625');
    expect(enCertsText).toContain('AWS Certified AI Practitioner');
    expect(enCertsText).toContain('N2');
  });

  it('contains zero legacy placeholders, dead 404 links, or # links and includes verified live Vercel projects', () => {
    const expectedVercelUrls = [
      'https://jp-takumi-construct.vercel.app',
      'https://res-backend-pos-khaki.vercel.app',
      'https://learn-stack-six.vercel.app',
    ];
    const deadUrls = [
      'https://cms-yu-durpal.vercel.app',
      'https://ecommerce-api-free.vercel.app',
    ];

    for (const content of [portfolioJa, portfolioEn]) {
      const liveUrls = content.projectsSection.items
        .map(p => p.liveUrl)
        .filter((u): u is string => Boolean(u));

      expect(liveUrls).toEqual(expect.arrayContaining(expectedVercelUrls));
      for (const dead of deadUrls) {
        expect(liveUrls).not.toContain(dead);
      }

      for (const project of content.projectsSection.items) {
        expect(project.title).not.toMatch(/Project title/i);
        expect(project.description).not.toMatch(/Give a short description/i);

        if (project.liveUrl) {
          expect(project.liveUrl).toMatch(/^https:\/\//);
          expect(project.liveUrl).not.toContain('reactresume.com');
        }
        if (project.repoUrl) {
          expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/Echo-Scaler\//);
        }
      }
    }
  });

  it('verifies all referenced static images and updated December 2026 CV PDFs exist in public/', () => {
    const publicDir = path.resolve(__dirname, '../../public');
    const requiredAssets = [
      'assets/Shokumukeirekisho_KyawWaiYan_202612.pdf',
      'assets/resume.pdf',
      'images/profile.jpg',
      'icon.svg',
    ];

    for (const relPath of requiredAssets) {
      const absPath = path.join(publicDir, relPath);
      expect(fs.existsSync(absPath), `Missing asset: ${relPath}`).toBe(true);
      expect(fs.statSync(absPath).size).toBeGreaterThan(100);
    }

    for (const project of portfolioJa.projectsSection.items) {
      if (project.imageSrc) {
        const absImg = path.join(publicDir, project.imageSrc.replace(/^\//, ''));
        expect(fs.existsSync(absImg), `Missing project image: ${project.imageSrc}`).toBe(true);
      }
    }

    for (const article of portfolioJa.writingSection.articles) {
      const absImg = path.join(publicDir, article.imageSrc.replace(/^\//, ''));
      expect(fs.existsSync(absImg), `Missing blog image: ${article.imageSrc}`).toBe(true);
    }
  });
});
