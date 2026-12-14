import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { COURSES, COURSE_FILTERS } from '../../data/career.data';
import type { Course } from '../../models/portfolio.models';
import { SectionHeader } from '../../shared/ui/section-header';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-certifications',
  imports: [SectionHeader, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  private readonly config = inject(SITE_CONFIG);

  protected readonly filters = COURSE_FILTERS;
  protected readonly filter = signal<Course['area'] | 'all'>('all');
  protected readonly courses = computed(() => {
    const filter = this.filter();
    return filter === 'all' ? COURSES : COURSES.filter((course) => course.area === filter);
  });
  protected readonly total = COURSES.length;

  protected certificateFor(course: Course): string | null {
    return this.config.assets.certificates[course.id] ?? null;
  }
}
