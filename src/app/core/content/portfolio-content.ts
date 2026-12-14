import { InjectionToken, inject } from '@angular/core';
import { SITE_CONFIG } from '../config/site-config';
import type {
  Course,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '../../models/portfolio.models';
import { staticPortfolioContent } from '../../data/portfolio-content.data';

/**
 * Everything the portfolio shows, in one typed contract.
 * Today it comes from the files in `src/app/data`; a future admin panel can provide the same
 * shape (for example as JSON fetched at build time) without changing any component.
 */
export interface PortfolioContent {
  readonly profile: Profile;
  readonly skills: readonly SkillCategory[];
  readonly projects: readonly Project[];
  readonly experience: readonly Experience[];
  readonly education: readonly Education[];
  readonly courses: readonly Course[];
}

/** Single entry point for portfolio content. Components inject this instead of importing data. */
export const PORTFOLIO_CONTENT = new InjectionToken<PortfolioContent>('PORTFOLIO_CONTENT', {
  providedIn: 'root',
  factory: () => staticPortfolioContent(inject(SITE_CONFIG)),
});

/** Total number of technologies across all categories. */
export function countSkills(categories: readonly SkillCategory[]): number {
  return categories.reduce((total, category) => total + category.skills.length, 0);
}
