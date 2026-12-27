import { describe, expect, it } from 'vitest';

import robots from '../../src/app/robots';
import sitemap from '../../src/app/sitemap';
import { portfolioEn, portfolioJa } from '../../src/data';

describe('SEO Routes & Bilingual Web CV Unit Tests', () => {
  it('generates valid sitemap entries for root and /cv on kwaiyan.it.com', () => {
    const entries = sitemap();
    const urls = entries.map(e => e.url);

    expect(urls).toEqual(['https://www.kwaiyan.it.com', 'https://www.kwaiyan.it.com/cv']);
    expect(entries[0]?.priority).toBe(1);
    expect(entries[1]?.priority).toBe(0.9);
  });

  it('generates permissive robots.txt pointing to kwaiyan.it.com sitemap', () => {
    const config = robots();
    expect(config.sitemap).toBe('https://www.kwaiyan.it.com/sitemap.xml');
    expect(config.rules).toMatchObject({ userAgent: '*', allow: '/' });
  });

  it('keeps portfolio Hero & Footer free of Katakana name clutter while preserving official furigana on /cv', () => {
    expect(portfolioJa.hero.name).toBe('Kyaw Wai Yan');
    expect(portfolioEn.hero.name).toBe('Kyaw Wai Yan');
    expect(portfolioEn.hero.subName).not.toContain('チョ ウエイ ヤン');
    expect(portfolioJa.footer.copyright).not.toContain('チョ ウエイ ヤン');
    expect(portfolioEn.footer.copyright).not.toContain('チョ ウエイ ヤン');

    // Official Japanese CV header keeps full legal/furigana name
    expect(portfolioJa.cvPage.doc.fullName).toContain('チョ ウエイ ヤン');
  });

  it('provides complete upgraded CV sections for both Japanese 職務経歴書 and English ATS Resume', () => {
    for (const content of [portfolioJa, portfolioEn]) {
      const { doc } = content.cvPage;
      expect(doc.executiveSummary.length).toBeGreaterThanOrEqual(4);
      expect(doc.coreCompetencies.length).toBeGreaterThanOrEqual(6);
      expect(doc.selfPr.length).toBe(4);
      expect(doc.email).toBe('waiyan.toshima12@gmail.com');
      expect(doc.website).toBe('https://www.kwaiyan.it.com');
    }
  });
});
