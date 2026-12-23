import content from '../../../content/portfolio.json';
import type { PortfolioContent } from '../core/content/portfolio-content';

/**
 * Content the site is built with (the default source of PORTFOLIO_CONTENT). `npm run content` brings
 * what the admin panel published; `scripts/generate-config.mjs` checks its shape before every build.
 */
export const STATIC_PORTFOLIO_CONTENT = content as unknown as PortfolioContent;
