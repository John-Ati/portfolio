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
      for (const link of project.links) {
        expect(link.url.startsWith('https://')).toBe(true);
      }
    }
  });

  it('links every project to its demo repository, named after the project id', () => {
    for (const project of PROJECTS) {
      const repositories = project.links.filter((link) => link.kind === 'repository');
      expect(repositories.map((link) => link.url)).toContain(
        `https://github.com/John-Ati/${project.id}`,
      );
    }
  });

  it('does not repeat a link inside a project', () => {
    for (const project of PROJECTS) {
      const urls = project.links.map((link) => link.url);
      expect(new Set(urls).size).toBe(urls.length);
    }
  });
});
