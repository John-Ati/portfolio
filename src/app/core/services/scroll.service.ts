import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Location } from '@angular/common';
import { sectionUrl } from '../navigation';
import { MotionService } from './motion.service';

export interface ScrollOptions {
  /** Animate the scroll (still disabled when the user prefers reduced motion). Default true. */
  readonly smooth?: boolean;
  /** Move keyboard focus to the section. Default true. */
  readonly focus?: boolean;
}

/**
 * Scrolls to a section of the one-page layout and keeps a clean URL (/proyectos) in sync.
 * It replaces the history entry instead of navigating, so the page is not re-created.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(Location);
  private readonly motion = inject(MotionService);

  scrollToSection(id: string, { smooth = true, focus = true }: ScrollOptions = {}): void {
    const target = this.document.getElementById(id);
    if (!target) return;
    const animate = smooth && !this.motion.prefersReducedMotion();
    target.scrollIntoView({ behavior: animate ? 'smooth' : 'instant' });
    this.syncUrl(id);
    if (!focus) return;
    // Move focus for keyboard and screen reader users without scrolling again.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  /** Updates the address bar to the section URL without a navigation. */
  syncUrl(id: string): void {
    const url = sectionUrl(id);
    if (this.location.path() !== url && !(url === '/' && this.location.path() === '')) {
      this.location.replaceState(url);
    }
  }
}
