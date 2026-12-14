import type { SiteConfig } from '../core/config/site-config.model';
import type { PortfolioContent } from '../core/content/portfolio-content';
import { COURSES, EDUCATION, buildExperience } from './career.data';
import { PROFILE } from './profile.data';
import { PROJECTS } from './projects.data';
import { SKILL_CATEGORIES } from './skills.data';

/** Content stored in this repository (the default source of PORTFOLIO_CONTENT). */
export function staticPortfolioContent(
  config: Pick<SiteConfig, 'currentRole' | 'currentRoleStart'>,
): PortfolioContent {
  return {
    profile: PROFILE,
    skills: SKILL_CATEGORIES,
    projects: PROJECTS,
    experience: buildExperience(config),
    education: EDUCATION,
    courses: COURSES,
  };
}
