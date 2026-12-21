import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { siGithub } from 'simple-icons';

/** Stroke icons drawn for this project (24x24, 2px stroke). GitHub uses its Simple Icons mark. */
const STROKE_ICONS = {
  linkedin: 'M4 4h16v16H4z M8 10v6 M8 7.5v.01 M12 16v-6 M12 12.5a2.5 2.5 0 0 1 5 0V16',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  file: 'M6 2h8l5 5v15H6z M14 2v5h5 M9 13h7 M9 17h7',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
  copy: 'M8 8h12v12H8z M16 8V4H4v12h4',
  check: 'M4 12l5 5L20 6',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  terminal: 'M4 5h16v14H4z M7 9l3 3-3 3 M12 15h5',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  lock: 'M6 11h12v10H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  briefcase: 'M3 8h18v12H3z M9 8V5h6v3 M3 13h18',
  graduation: 'M2 9l10-5 10 5-10 5z M6 11v5c3.5 2.5 8.5 2.5 12 0v-5 M22 9v6',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8.5 13.5L7 22l5-3 5 3-1.5-8.5',
  arrowUp: 'M12 19V5 M5 12l7-7 7 7',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  monitor: 'M3 4h18v12H3z M8 20h8 M12 16v4',
} as const;

export type UiIconName = keyof typeof STROKE_ICONS | 'github';

@Component({
  selector: 'app-ui-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    @if (name() === 'github') {
      <svg
        viewBox="0 0 24 24"
        [attr.width]="size()"
        [attr.height]="size()"
        fill="currentColor"
        focusable="false"
      >
        <path [attr.d]="githubPath" />
      </svg>
    } @else {
      <svg
        viewBox="0 0 24 24"
        [attr.width]="size()"
        [attr.height]="size()"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        focusable="false"
      >
        <path [attr.d]="path()" />
      </svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
    }
  `,
})
export class UiIcon {
  readonly name = input.required<UiIconName>();
  readonly size = input(18);

  protected readonly githubPath = siGithub.path;
  protected readonly path = computed(() => {
    const name = this.name();
    return name === 'github' ? '' : STROKE_ICONS[name];
  });
}
