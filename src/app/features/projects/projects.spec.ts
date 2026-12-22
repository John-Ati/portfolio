import type { Project } from '../../models/portfolio.models';
import { filterProjects } from './projects';

// Content of its own: what the panel publishes must not break the tests of the code.
// The shape of the real content is checked by `scripts/generate-config.mjs` before every build.
const project = (id: string, categories: Project['categories']) => ({ id, categories }) as Project;
const PROJECTS = [project('chat', ['backend', 'ai']), project('shop', ['frontend'])];

describe('filterProjects', () => {
  it('returns every project for "all"', () => {
    expect(filterProjects(PROJECTS, 'all')).toHaveLength(2);
  });

  it('keeps only projects tagged with the category', () => {
    expect(filterProjects(PROJECTS, 'ai').map(({ id }) => id)).toEqual(['chat']);
  });
});
