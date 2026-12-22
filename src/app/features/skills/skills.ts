import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import type { SkillCategory } from '../../models/portfolio.models';
import { PORTFOLIO_CONTENT, countSkills } from '../../core/content/portfolio-content';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { TechIcon } from '../../shared/ui/tech-icon';
import { focusTab, nextTabIndex } from '../../shared/utils/tab-keyboard';

interface SkillTab {
  readonly id: string;
  readonly command: string;
  readonly label: string;
  readonly description: string;
  /** Categories rendered in the panel: one for a category tab, every category for "all". */
  readonly groups: readonly SkillCategory[];
}

const ALL_TAB_ID = 'all';

@Component({
  selector: 'app-skills',
  imports: [SectionHeader, RevealDirective, TechIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  private readonly categories = inject(PORTFOLIO_CONTENT).skills;

  protected readonly tabs: readonly SkillTab[] = [
    {
      id: ALL_TAB_ID,
      command: '$ todos',
      label: 'Todas las tecnologías',
      description: 'Vista completa, agrupada por área.',
      groups: this.categories,
    },
    ...this.categories.map((category) => ({
      id: category.id,
      command: category.command,
      label: category.label,
      description: category.description,
      groups: [category],
    })),
  ];
  protected readonly totalSkills = countSkills(this.categories);
  protected readonly activeIndex = signal(0);
  protected readonly active = computed(() => this.tabs[this.activeIndex()]);
  protected readonly showsAll = computed(() => this.active().id === ALL_TAB_ID);
  /** Index of the first tile of each group, so the color wave runs across all groups in order. */
  protected readonly groupOffsets = computed(() => {
    let total = 0;
    return this.active().groups.map((group) => {
      const offset = total;
      total += group.skills.length;
      return offset;
    });
  });

  protected onTabKeydown(event: KeyboardEvent): void {
    const index = nextTabIndex(event.key, this.activeIndex(), this.tabs.length);
    if (index === null) return;
    event.preventDefault();
    this.activeIndex.set(index);
    focusTab(event, index);
  }
}
