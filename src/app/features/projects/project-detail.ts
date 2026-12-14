import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Project, ProjectCategory } from '../../models/portfolio.models';
import { UiIcon } from '../../shared/ui/ui-icon';

export const CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  backend: 'BACKEND',
  frontend: 'FRONTEND',
  integration: 'INTEGRACIÓN',
  ai: 'IA',
};

@Component({
  selector: 'app-project-detail',
  imports: [UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  readonly project = input.required<Project>();
  readonly image = input<string | null>(null);
  readonly headingId = input.required<string>();

  protected readonly categoryLabels = CATEGORY_LABELS;
  protected readonly contextLine = computed(() => {
    const { client, context, period } = this.project();
    return [client, context, period].filter((part): part is string => !!part).join(' · ');
  });
}
