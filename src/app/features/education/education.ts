import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio-content';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header';

@Component({
  selector: 'app-education',
  imports: [SectionHeader, RevealDirective],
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
            <li class="degree" appReveal>
              @if (logos[item.id]; as logo) {
                <img
                  class="degree__seal degree__seal--logo"
                  [src]="logo"
                  [alt]="'Logo de ' + item.institution"
                  width="64"
                  height="64"
                  loading="lazy"
                />
              } @else {
                <span class="degree__seal mono" aria-hidden="true">{{ item.acronym }}</span>
              }
              <div class="degree__body">
                <p class="degree__tags mono">
                  <span class="degree__level">{{ item.level }}</span>
                  <span class="degree__status" [class.degree__status--progress]="item.inProgress">
                    {{ item.inProgress ? '● En curso' : '✓ Titulado' }}
                  </span>
                </p>
                <h3 class="degree__name">{{ item.degree }}</h3>
                <p class="degree__institution">{{ item.institution }}</p>
                @if (!item.inProgress) {
                  <p class="degree__detail">{{ item.status }}</p>
                }
                @if (item.progress; as progress) {
                  <div class="degree__progress">
                    <div
                      class="progress"
                      role="progressbar"
                      [attr.aria-valuenow]="progress.done"
                      aria-valuemin="0"
                      [attr.aria-valuemax]="progress.total"
                      [attr.aria-label]="'Avance de ' + item.degree"
                    >
                      <span [style.width.%]="(progress.done / progress.total) * 100"></span>
                    </div>
                    <p class="degree__detail mono">
                      {{
                        item.detail ||
                          progress.done + ' de ' + progress.total + ' módulos aprobados'
                      }}
                    </p>
                  </div>
                }
              </div>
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
      gap: 1.25rem;
      list-style: none;
    }
    .degree {
      position: relative;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 1.25rem;
      overflow: hidden;
      padding: clamp(1.25rem, 2.5vw, 1.75rem);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--surface);
      box-shadow: var(--panel-shadow);
      transition:
        border-color 0.25s,
        transform 0.25s var(--ease);
    }
    .degree::before {
      content: '';
      position: absolute;
      inset: 0 auto 0 0;
      width: 3px;
      background: var(--accent);
    }
    .degree:hover {
      border-color: var(--border-strong);
      transform: translateY(-3px);
    }
    .degree__seal {
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius);
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.04em;
    }
    .degree__seal--logo {
      padding: 6px;
      object-fit: contain;
      background: #fff;
    }
    .degree__body {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      min-width: 0;
    }
    .degree__tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .degree__level {
      color: var(--text-dim);
    }
    .degree__status {
      color: var(--accent);
    }
    .degree__status--progress {
      color: var(--info);
    }
    .degree__name {
      font-size: clamp(1.1rem, 1.8vw, 1.3rem);
      line-height: 1.3;
    }
    .degree__institution {
      color: var(--text-muted);
      font-weight: 600;
    }
    .degree__detail {
      color: var(--text-dim);
      font-size: 0.85rem;
    }
    .degree__progress {
      display: grid;
      gap: 0.4rem;
      margin-top: 0.4rem;
    }
    .progress {
      height: 6px;
      overflow: hidden;
      border-radius: 999px;
      background: var(--surface-2);
    }
    .progress span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, var(--info), var(--accent));
    }
    @media (max-width: 900px) {
      .education {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 420px) {
      .degree {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class EducationSection {
  protected readonly education = inject(PORTFOLIO_CONTENT).education;
  protected readonly logos = inject(SITE_CONFIG).assets.institutionLogos;
}
