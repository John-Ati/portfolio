import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio-content';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { UiIcon } from '../../shared/ui/ui-icon';

/**
 * Contact through real channels only (mailto, copy to clipboard, profiles).
 * There is intentionally no form: a static site cannot send messages without a backend.
 */
@Component({
  selector: 'app-contact',
  imports: [SectionHeader, RevealDirective, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly profile = inject(PORTFOLIO_CONTENT).profile;
  protected readonly copyStatus = signal<'idle' | 'copied' | 'failed'>('idle');
  private resetTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.resetTimer));
  }

  protected async copyEmail(email: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(email);
      this.copyStatus.set('copied');
    } catch {
      this.copyStatus.set('failed');
    }
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.copyStatus.set('idle'), 2500);
  }
}
