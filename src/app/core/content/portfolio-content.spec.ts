import { TestBed } from '@angular/core/testing';
import { EducationSection } from '../../features/education/education';
import { STATIC_PORTFOLIO_CONTENT } from '../../data/portfolio-content.data';
import { PORTFOLIO_CONTENT, type PortfolioContent, countSkills } from './portfolio-content';

const { skills: SKILLS } = STATIC_PORTFOLIO_CONTENT;

describe('PORTFOLIO_CONTENT', () => {
  it('defaults to the content stored in the repository', () => {
    const content = TestBed.inject(PORTFOLIO_CONTENT);
    expect(content).toBe(STATIC_PORTFOLIO_CONTENT);
  });

  it('lets another source replace the content without changing components', () => {
    const defaults = TestBed.inject(PORTFOLIO_CONTENT);
    TestBed.resetTestingModule();
    const custom: PortfolioContent = {
      ...defaults,
      education: [
        {
          id: 'panel',
          institution: 'Universidad',
          degree: 'Grado cargado desde el panel',
          status: 'En curso',
          inProgress: true,
          level: 'Posgrado',
          acronym: 'U',
          progress: { done: 10, total: 15 },
        },
      ],
    };
    TestBed.configureTestingModule({
      imports: [EducationSection],
      providers: [{ provide: PORTFOLIO_CONTENT, useValue: custom }],
    });
    const fixture = TestBed.createComponent(EducationSection);
    fixture.detectChanges();
    const names = (fixture.nativeElement as HTMLElement).querySelectorAll('.degree__name');
    expect(names).toHaveLength(1);
    expect(names[0].textContent).toContain('Grado cargado desde el panel');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      '10 de 15 módulos aprobados',
    );
  });

  it('counts every technology across categories', () => {
    expect(countSkills(SKILLS)).toBe(SKILLS.flatMap((category) => category.skills).length);
  });
});
