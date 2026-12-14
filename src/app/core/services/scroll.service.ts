import { DOCUMENT, Injectable, inject } from '@angular/core';
import { MotionService } from './motion.service';

/** Smooth in-page navigation that respects reduced motion and keeps the URL hash in sync. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly motion = inject(MotionService);

  scrollToSection(id: string): void {
    const target = this.document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: this.motion.prefersReducedMotion() ? 'auto' : 'smooth' });
    this.document.defaultView?.history.replaceState(null, '', `#${id}`);
    // Move focus for keyboard and screen reader users without scrolling again.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
}
