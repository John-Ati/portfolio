import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { SITE_CONFIG } from '../../core/config/site-config';
import { EDUCATION } from '../../data/career.data';
import { PROFILE } from '../../data/profile.data';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { focusTab, nextTabIndex } from '../../shared/utils/tab-keyboard';

interface TerminalTab {
  readonly id: string;
  readonly command: string;
  readonly lines: readonly { readonly key: string; readonly value: string }[];
}

@Component({
  selector: 'app-about',
  imports: [SectionHeader, RevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly profile = PROFILE;

  protected readonly tabs: readonly TerminalTab[] = [
    {
      id: 'whoami',
      command: 'whoami --verbose',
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
      id: 'stack',
      command: 'stack --summary',
      lines: [
        { key: 'frontend', value: 'Angular · TypeScript · Native Federation' },
        { key: 'backend', value: '.NET 8 · NestJS · Node.js · FastAPI' },
        { key: 'datos', value: 'Oracle · PostgreSQL · MongoDB' },
        { key: 'mensajería', value: 'Apache Kafka' },
        { key: 'ia', value: 'n8n · OpenAI · pgvector · Claude Code' },
        { key: 'devops', value: 'Git · GitLab CI/CD · Docker' },
      ],
    },
    {
      id: 'education',
      command: 'cat formacion.txt',
      lines: EDUCATION.map((item) => ({
        key: item.inProgress ? 'en curso' : 'título',
        value: `${item.degree} — ${item.institution}`,
      })),
    },
  ];

  protected readonly activeIndex = signal(0);
  protected readonly activeTab = computed(() => this.tabs[this.activeIndex()]);

  protected onTabKeydown(event: KeyboardEvent): void {
    const index = nextTabIndex(event.key, this.activeIndex(), this.tabs.length);
    if (index === null) return;
    event.preventDefault();
    this.activeIndex.set(index);
    focusTab(event, index);
  }
}
