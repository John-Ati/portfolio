import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { MENU_ITEMS, MENU_PARENT, NAV_ITEMS, sectionUrl } from '../../core/navigation';
import { ScrollService } from '../../core/services/scroll.service';
import { ThemeService, type ThemeMode } from '../../core/services/theme.service';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-navbar',
  imports: [UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class Navbar {
  private readonly scroll = inject(ScrollService);
  private readonly document = inject(DOCUMENT);

  protected readonly theme = inject(ThemeService);
  protected readonly themeLabels: Readonly<Record<ThemeMode, string>> = {
    system: 'Sistema',
    light: 'Claro',
    dark: 'Oscuro',
  };
  protected readonly themeIcons = { system: 'monitor', light: 'sun', dark: 'moon' } as const;
  protected readonly items = MENU_ITEMS;
  protected readonly activeId = signal(NAV_ITEMS[0].id);
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Lock page scroll while the mobile menu is open.
    effect(() => {
      this.document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 12);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      const desktop = matchMedia('(min-width: 961px)');
      const onResize = (event: MediaQueryListEvent) => event.matches && this.menuOpen.set(false);
      desktop.addEventListener('change', onResize);

      // Scroll spy: the section crossing the upper third of the viewport is active.
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            this.activeId.set(MENU_PARENT[entry.target.id] ?? entry.target.id);
            this.scroll.syncUrl(entry.target.id);
          }
        },
        { rootMargin: '-35% 0px -60% 0px' },
      );
      for (const item of NAV_ITEMS) {
        const section = this.document.getElementById(item.id);
        if (section) observer.observe(section);
      }

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        desktop.removeEventListener('change', onResize);
        observer.disconnect();
        this.document.body.style.overflow = '';
      });
    });
  }

  protected readonly urlOf = sectionUrl;

  protected navigate(event: Event, id: string): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.activeId.set(MENU_PARENT[id] ?? id);
    this.scroll.scrollToSection(id);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
