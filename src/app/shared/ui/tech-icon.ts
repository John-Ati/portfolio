import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TECH_ICONS, monogram } from '../../core/icons/tech-icons';

/** Brand icon from the registry, or a monogram when the technology has none. Decorative. */
@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--brand]': 'brand()' },
  template: `
    @if (icon(); as data) {
      <svg
        viewBox="0 0 24 24"
        [attr.width]="size()"
        [attr.height]="size()"
        [class.line]="data.stroke"
        focusable="false"
      >
        <path [attr.d]="data.path" />
      </svg>
    } @else {
      <span
        class="monogram"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [style.font-size.px]="size() * 0.36"
        >{{ letters() }}</span
      >
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      color: inherit;
    }
    svg {
      fill: currentColor;
    }
    svg.line {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .monogram {
      display: inline-grid;
      place-items: center;
      border: 1.5px solid currentColor;
      border-radius: 6px;
      font-family: var(--font-mono);
      font-weight: 700;
      letter-spacing: -0.02em;
    }
  `,
})
export class TechIcon {
  readonly name = input.required<string>();
  readonly iconKey = input<string | undefined>(undefined);
  readonly size = input(28);

  protected readonly icon = computed(() => {
    const key = this.iconKey();
    return key ? (TECH_ICONS[key] ?? null) : null;
  });
  protected readonly letters = computed(() => monogram(this.name()));
  protected readonly brand = computed(() => {
    const icon = this.icon();
    // Very dark brand colors would be invisible on the dark background.
    return icon && !isTooDark(icon.hex) ? `#${icon.hex}` : 'var(--accent)';
  });
}

function isTooDark(hex: string): boolean {
  const value = Number.parseInt(hex, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
}
