import content from '../../../content/portfolio.json';
import type { PortfolioContent } from '../core/content/portfolio-content';

/**
 * Content stored in this repository (the default source of PORTFOLIO_CONTENT). The admin panel
 * writes the file; `scripts/generate-config.mjs` checks its shape before every build.
 */
export const STATIC_PORTFOLIO_CONTENT = content as unknown as PortfolioContent;
