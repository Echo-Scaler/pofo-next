import { portfolioEn } from './portfolio.en';
import { portfolioJa } from './portfolio.ja';
import { Language, PortfolioContent } from './types';

export const portfolioByLocale: Record<Language, PortfolioContent> = {
  ja: portfolioJa,
  en: portfolioEn,
};

export * from './types';
export { portfolioEn, portfolioJa };
