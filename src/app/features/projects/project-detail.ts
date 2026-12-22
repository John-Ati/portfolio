import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type {
  Project,
  ProjectCategory,
  ProjectLink,
  ProjectLinkKind,
} from '../../models/portfolio.models';
import { UiIcon, type UiIconName } from '../../shared/ui/ui-icon';

export const CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  backend: 'BACKEND',
  frontend: 'FRONTEND',
  integration: 'INTEGRACIÓN',
  ai: 'IA',
};

/** How each kind of link is shown. Adding a ProjectLinkKind requires an entry here. */
const LINK_STYLES: Readonly<
  Record<
    ProjectLinkKind,
    { readonly label: string; readonly icon: UiIconName; readonly primary: boolean }
  >
> = {
  repository: { label: 'Ver código', icon: 'github', primary: false },
  demo: { label: 'Ver demo', icon: 'external', primary: true },
  docs: { label: 'Documentación', icon: 'file', primary: false },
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
  /** Links ready to render: the custom label when given, otherwise the default of its kind. */
  protected readonly links = computed(() =>
    this.project().links.map((link: ProjectLink) => {
      const style = LINK_STYLES[link.kind];
      return {
        url: link.url,
        label: link.label ?? style.label,
        icon: style.icon,
        primary: style.primary,
      };
    }),
  );
}
