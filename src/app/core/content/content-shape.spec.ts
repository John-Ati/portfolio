import content from '../../../../content/portfolio.json';
// @ts-expect-error A plain script, shared with the build.
import { checkContent } from '../../../../scripts/content-shape.mjs';

describe('checkContent', () => {
  it('accepts the content of the repository', () => {
    expect(checkContent(content)).toEqual([]);
  });

  it('tells where the content is wrong', () => {
    const course = { id: 'x', name: 'X', provider: null, date: '2026', area: 'ai', topics: [] };
    const wrong = {
      ...content,
      contact: { ...content.contact, githubUrl: 'javascript:alert(1)' },
      courses: [course, { ...course, area: 'cocina' }],
      skills: null,
    };
    expect(checkContent(wrong)).toEqual([
      'content.contact.githubUrl: wrong value',
      'content.skills: it must be a list',
      'content.courses: repeated id x',
      'content.courses[1].area: wrong value',
    ]);
  });

  it('rejects a progress bar that cannot be drawn', () => {
    const [degree] = content.education;
    const withProgress = (progress: unknown) => ({
      ...content,
      education: [{ ...degree, progress }],
    });
    expect(checkContent(withProgress({ done: 0, total: 0 }))).toEqual([
      'content.education[0].progress: wrong value',
    ]);
    expect(checkContent(withProgress({ done: 16, total: 15 }))).toEqual([
      'content.education[0].progress: wrong value',
    ]);
    expect(checkContent(withProgress({ done: 15, total: 15 }))).toEqual([]);
  });
});
