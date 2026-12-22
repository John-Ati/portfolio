import { TestBed } from '@angular/core/testing';
import type { Project } from '../../models/portfolio.models';
import { ProjectDetail } from './project-detail';

const baseProject: Project = {
  id: 'sample',
  name: 'Sample project',
  client: 'Sector de prueba',
  context: 'Demo',
  period: null,
  categories: ['backend'],
  summary: 'Summary',
  goal: 'Goal',
  role: 'Role',
  highlights: [],
  flow: ['A', 'B'],
  stack: ['TypeScript'],
  links: [],
};

function renderLinks(project: Project): HTMLAnchorElement[] {
  const fixture = TestBed.createComponent(ProjectDetail);
  fixture.componentRef.setInput('project', project);
  fixture.componentRef.setInput('headingId', 'detail-title');
  fixture.detectChanges();
  return Array.from(
    (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.detail__links a'),
  );
}

describe('ProjectDetail links', () => {
  it('shows no link area when the project has no public links', () => {
    expect(renderLinks(baseProject)).toHaveLength(0);
  });

  it('renders every link in order, with default or custom labels', () => {
    const links = renderLinks({
      ...baseProject,
      links: [
        { kind: 'repository', url: 'https://github.com/example/api' },
        { kind: 'repository', url: 'https://github.com/example/web', label: 'Código del frontend' },
        { kind: 'demo', url: 'https://demo.example.com' },
      ],
    });

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/example/api',
      'https://github.com/example/web',
      'https://demo.example.com',
    ]);
    expect(links[0].textContent).toContain('Ver código');
    expect(links[1].textContent).toContain('Código del frontend');
    expect(links[2].textContent).toContain('Ver demo');
    expect(links[2].classList).toContain('btn--primary');
    for (const link of links) {
      expect(link.target).toBe('_blank');
      expect(link.rel).toContain('noopener');
    }
  });
});
