import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION } from '../../data/career.data';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-education',
  imports: [SectionHeader, RevealDirective, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="formacion" class="section" aria-labelledby="education-title">
      <div class="container">
        <app-section-header
          code="// 05 · formación"
          title="Mi"
          highlight="formación"
          headingId="education-title"
          subtitle="Formación universitaria y de posgrado."
        />
        <ul class="education" role="list">
          @for (item of education; track item.id) {
            <li class="degree panel" appReveal>
              <span class="degree__icon" aria-hidden="true"
                ><app-ui-icon name="graduation" [size]="26"
              /></span>
              <p class="degree__status mono" [class.degree__status--progress]="item.inProgress">
                {{ item.status }}
              </p>
              <h3 class="degree__name">{{ item.degree }}</h3>
              <p class="degree__institution">{{ item.institution }}</p>
              @if (item.detail) {
                <p class="degree__detail mono">{{ item.detail }}</p>
              }
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .education {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.5rem;
      list-style: none;
    }
    .degree {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: clamp(1.3rem, 3vw, 2rem);
      transition:
        border-color 0.25s,
        transform 0.25s var(--ease);
    }
    .degree:hover {
      border-color: var(--border-strong);
      transform: translateY(-4px);
    }
    .degree__icon {
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      margin-bottom: 0.5rem;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius);
      background: var(--accent-soft);
      color: var(--accent);
    }
    .degree__status {
      align-self: flex-start;
      padding: 0.15rem 0.6rem;
      border: 1px solid var(--border-strong);
      border-radius: 4px;
      color: var(--accent);
      font-size: 0.72rem;
    }
    .degree__status--progress {
      border-color: rgb(92 200 255 / 45%);
      color: var(--info);
    }
    .degree__name {
      font-size: clamp(1.15rem, 2.4vw, 1.4rem);
      line-height: 1.3;
    }
    .degree__institution {
      color: var(--text-muted);
    }
    .degree__detail {
      color: var(--text-dim);
      font-size: 0.78rem;
    }
    @media (max-width: 760px) {
      .education {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class EducationSection {
  protected readonly education = EDUCATION;
}
