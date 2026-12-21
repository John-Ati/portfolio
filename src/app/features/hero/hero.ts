import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { MotionService } from '../../core/services/motion.service';
import { ScrollService } from '../../core/services/scroll.service';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio-content';
import type { SkillCategory } from '../../models/portfolio.models';
import { TechSphere, type SphereItem } from '../../shared/ui/tech-sphere';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-hero',
  imports: [TechSphere, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly config = inject(SITE_CONFIG);
  private readonly motion = inject(MotionService);
  private readonly scroll = inject(ScrollService);

  private readonly content = inject(PORTFOLIO_CONTENT);
  protected readonly profile = this.content.profile;
  protected readonly roles = [
    this.profile.title,
    this.config.currentRole,
    ...this.profile.heroRoles,
  ];
  protected readonly typed = signal(this.roles[0]);
  protected readonly sphereItems: readonly SphereItem[] = uniqueSphereItems(this.content.skills);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (this.motion.prefersReducedMotion()) return;
      let timer: ReturnType<typeof setTimeout>;
      let roleIndex = 0;
      let length = this.roles[0].length;
      let deleting = true;

      // Deletes the current role, then types the next one.
      const step = () => {
        const role = this.roles[roleIndex];
        if (deleting) {
          length--;
          this.typed.set(role.slice(0, length));
          if (length > 0) {
            timer = setTimeout(step, 35);
            return;
          }
          deleting = false;
          roleIndex = (roleIndex + 1) % this.roles.length;
          timer = setTimeout(step, 300);
          return;
        }
        length++;
        this.typed.set(role.slice(0, length));
        if (length < role.length) {
          timer = setTimeout(step, 70);
          return;
        }
        deleting = true;
        timer = setTimeout(step, 2200);
      };
      timer = setTimeout(step, 2500);
      destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }

  protected goTo(event: Event, id: string): void {
    event.preventDefault();
    this.scroll.scrollToSection(id);
  }
}

function uniqueSphereItems(categories: readonly SkillCategory[]): SphereItem[] {
  const seen = new Set<string>();
  const items: SphereItem[] = [];
  for (const category of categories) {
    for (const skill of category.skills) {
      if (!skill.sphere || seen.has(skill.name)) continue;
      seen.add(skill.name);
      items.push({ name: skill.name, icon: skill.icon });
    }
  }
  return items;
}
