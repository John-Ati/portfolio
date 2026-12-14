import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { PROJECT_FILTERS } from '../../data/projects.data';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio-content';
import type { Project, ProjectCategory } from '../../models/portfolio.models';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { UiIcon } from '../../shared/ui/ui-icon';
import { CATEGORY_LABELS, ProjectDetail } from './project-detail';

export type ProjectFilter = ProjectCategory | 'all';

export function filterProjects(
  projects: readonly Project[],
  filter: ProjectFilter,
): readonly Project[] {
  return filter === 'all'
    ? projects
    : projects.filter((project) => project.categories.includes(filter));
}

@Component({
  selector: 'app-projects',
  imports: [SectionHeader, RevealDirective, ProjectDetail, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly config = inject(SITE_CONFIG);
  private readonly projects = inject(PORTFOLIO_CONTENT).projects;
  private readonly injector = inject(Injector);
  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  protected readonly filters = PROJECT_FILTERS;
  protected readonly categoryLabels = CATEGORY_LABELS;
  protected readonly filter = signal<ProjectFilter>('all');
  protected readonly visible = computed(() => filterProjects(this.projects, this.filter()));
  private readonly selectedId = signal(this.projects[0]?.id ?? '');
  protected readonly selected = computed(
    () => this.visible().find((project) => project.id === this.selectedId()) ?? this.visible()[0],
  );
  protected readonly selectedPosition = computed(() => this.visible().indexOf(this.selected()) + 1);
  /** Below this width the inspector becomes a card list with a modal detail. */
  protected readonly compact = signal(false);
  protected readonly dialogOpen = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const query = matchMedia('(max-width: 900px)');
      const update = () => {
        this.compact.set(query.matches);
        if (!query.matches) this.closeDialog();
      };
      update();
      query.addEventListener('change', update);
      destroyRef.onDestroy(() => query.removeEventListener('change', update));
    });
  }

  protected imageFor(project: Project): string | null {
    return this.config.assets.projectImages[project.id] ?? null;
  }

  protected setFilter(filter: ProjectFilter): void {
    this.filter.set(filter);
  }

  protected select(project: Project): void {
    this.selectedId.set(project.id);
    if (this.compact()) {
      const dialog = this.dialogRef()?.nativeElement;
      if (dialog && !dialog.open) {
        this.dialogOpen.set(true);
        dialog.showModal();
        // Content renders after the signal change: focus the close button once it exists.
        afterNextRender(() => this.closeButton()?.nativeElement.focus(), {
          injector: this.injector,
        });
      }
    }
  }

  protected closeDialog(): void {
    this.dialogRef()?.nativeElement.close();
  }

  protected onDialogClick(event: MouseEvent): void {
    // A click on the backdrop targets the dialog element itself.
    if (event.target === event.currentTarget) this.closeDialog();
  }
}
