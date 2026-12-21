import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { COURSE_FILTERS } from '../../data/career.data';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio-content';
import type { Course } from '../../models/portfolio.models';
import { SectionHeader } from '../../shared/ui/section-header';
import { TechIcon } from '../../shared/ui/tech-icon';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-certifications',
  imports: [SectionHeader, UiIcon, TechIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  private readonly config = inject(SITE_CONFIG);
  private readonly allCourses = inject(PORTFOLIO_CONTENT).courses;

  protected readonly filters = COURSE_FILTERS;
  protected readonly filter = signal<Course['area'] | 'all'>('all');
  protected readonly courses = computed(() => {
    const filter = this.filter();
    return filter === 'all'
      ? this.allCourses
      : this.allCourses.filter((course) => course.area === filter);
  });
  protected readonly total = this.allCourses.length;
  protected readonly areaLabels: Readonly<Record<Course['area'], string>> = {
    frontend: 'Frontend',
    backend: 'Backend',
    ai: 'IA y automatización',
    tools: 'Herramientas',
  };

  protected isImage(file: string): boolean {
    return /\.(webp|avif|png|jpe?g)$/i.test(file);
  }

  protected certificateFor(course: Course): string | null {
    return this.config.assets.certificates[course.id] ?? null;
  }
}
