import { PROJECTS } from '../../data/projects.data';
import { filterProjects } from './projects';

describe('filterProjects', () => {
  it('returns every project for "all"', () => {
    expect(filterProjects(PROJECTS, 'all')).toHaveLength(PROJECTS.length);
  });

  it('keeps only projects tagged with the category', () => {
    const ai = filterProjects(PROJECTS, 'ai');
    expect(ai.length).toBeGreaterThan(0);
    expect(ai.every((project) => project.categories.includes('ai'))).toBe(true);
  });
});

describe('project data', () => {
  it('uses unique ids (they double as screenshot file names)', () => {
    const ids = PROJECTS.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only links to https resources', () => {
    for (const project of PROJECTS) {
      for (const url of [project.repoUrl, project.demoUrl]) {
        if (url) expect(url.startsWith('https://')).toBe(true);
      }
    }
  });
});
