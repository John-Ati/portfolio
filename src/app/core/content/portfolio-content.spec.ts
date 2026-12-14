import { TestBed } from '@angular/core/testing';
import { EducationSection } from '../../features/education/education';
import { EDUCATION } from '../../data/career.data';
import { SKILL_CATEGORIES } from '../../data/skills.data';
import { PORTFOLIO_CONTENT, type PortfolioContent, countSkills } from './portfolio-content';

describe('PORTFOLIO_CONTENT', () => {
  it('defaults to the content stored in the repository', () => {
    const content = TestBed.inject(PORTFOLIO_CONTENT);
    expect(content.education).toBe(EDUCATION);
    expect(content.skills).toBe(SKILL_CATEGORIES);
    expect(content.experience.length).toBeGreaterThan(0);
  });

  it('lets another source replace the content without changing components', () => {
    const defaults = TestBed.inject(PORTFOLIO_CONTENT);
    TestBed.resetTestingModule();
    const custom: PortfolioContent = {
      ...defaults,
      education: [{ ...EDUCATION[0], degree: 'Grado cargado desde el panel' }],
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
  });

  it('counts every technology across categories', () => {
    expect(countSkills(SKILL_CATEGORIES)).toBe(
      SKILL_CATEGORIES.flatMap((category) => category.skills).length,
    );
  });
});
