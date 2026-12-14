import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-section-header',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="section-header" appReveal>
      <p class="section-header__code mono" aria-hidden="true">{{ code() }}</p>
      <h2 [id]="headingId()">
        {{ title() }} <span class="accent">{{ highlight() }}</span>
      </h2>
      @if (subtitle()) {
        <p class="section-header__subtitle">{{ subtitle() }}</p>
      }
    </header>
  `,
  styles: `
    .section-header {
      margin-bottom: clamp(2.5rem, 6vw, 4rem);
      text-align: center;
    }
    .section-header__code {
      margin-bottom: 0.75rem;
      color: var(--text-dim);
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    h2 {
      font-size: clamp(2.1rem, 6vw, 3.6rem);
    }
    .accent {
      text-shadow: var(--title-glow);
    }
    .section-header__subtitle {
      max-width: 640px;
      margin: 1rem auto 0;
      color: var(--text-muted);
    }
  `,
})
export class SectionHeader {
  readonly code = input.required<string>();
  readonly title = input.required<string>();
  readonly highlight = input.required<string>();
  readonly subtitle = input<string>();
  readonly headingId = input.required<string>();
}
