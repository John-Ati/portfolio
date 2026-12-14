import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { SITE_CONFIG } from '../../core/config/site-config';
import { COURSES, EDUCATION } from '../../data/career.data';
import { PROJECTS } from '../../data/projects.data';
import { SKILL_CATEGORIES } from '../../data/skills.data';
import { ScrollService } from '../../core/services/scroll.service';
import { UiIcon } from '../../shared/ui/ui-icon';
import { PROFILE } from '../../data/profile.data';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { focusTab, nextTabIndex } from '../../shared/utils/tab-keyboard';

interface TerminalTab {
  readonly id: string;
  readonly label: string;
  readonly command: string;
  readonly lines: readonly { readonly key: string; readonly value: string }[];
}

@Component({
  selector: 'app-about',
  imports: [SectionHeader, RevealDirective, NgOptimizedImage, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly profile = PROFILE;
  private readonly scroll = inject(ScrollService);

  /** Figures derived from the portfolio data, so they never drift from the content. */
  protected readonly stats = [
    { value: PROJECTS.length, label: 'proyectos' },
    {
      value: SKILL_CATEGORIES.reduce((total, category) => total + category.skills.length, 0),
      label: 'tecnologías',
    },
    { value: COURSES.length, label: 'cursos' },
  ];

  protected readonly tabs: readonly TerminalTab[] = [
    {
      id: 'perfil',
      label: 'perfil',
      command: 'cat perfil.md',
      lines: [
        { key: 'nombre', value: PROFILE.fullName },
        { key: 'título', value: PROFILE.title },
        { key: 'rol', value: this.config.currentRole },
        { key: 'empresa', value: 'Viamatica S.A.' },
        { key: 'asignación', value: 'Citytech → Aseguradora del Sur' },
        { key: 'ubicación', value: PROFILE.location },
      ],
    },
    {
      id: 'tecnologias',
      label: 'tecnologías',
      command: 'ls tecnologias/',
      lines: [
        { key: 'frontend', value: 'Angular · TypeScript · JavaScript · microfrontends' },
        { key: 'backend', value: '.NET · NestJS · Node.js · Python' },
        { key: 'datos', value: 'Oracle · PostgreSQL · MongoDB' },
        { key: 'integración', value: 'APIs REST · Apache Kafka · CRM · contact center' },
        { key: 'ia', value: 'n8n · OpenAI · agentes · búsqueda vectorial' },
        { key: 'devops', value: 'Git · GitLab CI/CD · Docker' },
      ],
    },
    {
      id: 'formacion',
      label: 'formación',
      command: 'cat formacion.md',
      lines: EDUCATION.map((item) => ({
        key: item.inProgress ? 'en curso' : 'título',
        value: `${item.degree} — ${item.institution}`,
      })),
    },
  ];

  protected readonly activeIndex = signal(0);
  protected readonly activeTab = computed(() => this.tabs[this.activeIndex()]);

  protected goTo(event: Event, id: string): void {
    event.preventDefault();
    this.scroll.scrollToSection(id);
  }

  protected onTabKeydown(event: KeyboardEvent): void {
    const index = nextTabIndex(event.key, this.activeIndex(), this.tabs.length);
    if (index === null) return;
    event.preventDefault();
    this.activeIndex.set(index);
    focusTab(event, index);
  }
}
