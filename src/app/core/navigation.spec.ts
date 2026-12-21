import { routes } from '../app.routes';
import { NAV_ITEMS, sectionUrl } from './navigation';

describe('section navigation', () => {
  it('builds clean URLs without fragments', () => {
    expect(sectionUrl('inicio')).toBe('/');
    expect(sectionUrl('proyectos')).toBe('/proyectos');
    expect(sectionUrl('skills')).toBe('/tecnologias');
    expect(sectionUrl('unknown')).toBe('/');
    for (const item of NAV_ITEMS) expect(sectionUrl(item.id)).not.toContain('#');
  });

  it('declares one lazy-loaded route per section', () => {
    for (const item of NAV_ITEMS) {
      const route = routes.find((r) => r.path === item.path);
      expect(route?.loadComponent).toBeTypeOf('function');
      expect(route?.data?.['section']).toBe(item.id);
    }
  });
});
