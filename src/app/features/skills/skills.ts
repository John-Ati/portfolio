import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/skills.data';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { TechIcon } from '../../shared/ui/tech-icon';
import { focusTab, nextTabIndex } from '../../shared/utils/tab-keyboard';

@Component({
  selector: 'app-skills',
  imports: [SectionHeader, RevealDirective, TechIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly categories = SKILL_CATEGORIES;
  protected readonly activeIndex = signal(0);
  protected readonly active = computed(() => this.categories[this.activeIndex()]);

  protected onTabKeydown(event: KeyboardEvent): void {
    const index = nextTabIndex(event.key, this.activeIndex(), this.categories.length);
    if (index === null) return;
    event.preventDefault();
    this.activeIndex.set(index);
    focusTab(event, index);
  }
}
