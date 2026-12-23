import { InjectionToken } from '@angular/core';
import type {
  Course,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '../../models/portfolio.models';
import { STATIC_PORTFOLIO_CONTENT } from '../../data/portfolio-content.data';

/**
 * Everything the portfolio shows, in one typed contract.
 * The admin panel publishes it. What is built comes from `content/portfolio.json`, and what was
 * published after the build from `live-content.ts`.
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
  factory: () => STATIC_PORTFOLIO_CONTENT,
});

/** Total number of technologies across all categories. */
export function countSkills(categories: readonly SkillCategory[]): number {
  return categories.reduce((total, category) => total + category.skills.length, 0);
}
