import { DOCUMENT, DestroyRef, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLORS: Readonly<Record<ResolvedTheme, string>> = { dark: '#0a0d13', light: '#f4f6fa' };
const NEXT: Readonly<Record<ThemeMode, ThemeMode>> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

/**
 * Theme preference (system / light / dark), persisted in localStorage.
 * The inline script in index.html applies the same rule before first paint to avoid a flash.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly modeState = signal<ThemeMode>('system');
  private readonly resolvedState = signal<ResolvedTheme>('dark');
  readonly mode = this.modeState.asReadonly();
  readonly resolved = this.resolvedState.asReadonly();

  constructor() {
    if (!this.isBrowser) return;
    const stored = readStored();
    this.modeState.set(stored);
    const query = matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = () => this.modeState() === 'system' && this.apply();
    query.addEventListener('change', onSystemChange);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onSystemChange));
    this.apply();
  }

  cycle(): void {
    this.setMode(NEXT[this.modeState()]);
  }

  setMode(mode: ThemeMode): void {
    this.modeState.set(mode);
    try {
      if (mode === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies to this visit.
    }
    this.apply();
  }

  private apply(): void {
    const mode = this.modeState();
    const resolved: ResolvedTheme =
      mode === 'system'
        ? matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'
        : mode;
    this.resolvedState.set(resolved);
    this.document.documentElement.dataset['theme'] = resolved;
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[resolved]);
  }
}

function readStored(): ThemeMode {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}
