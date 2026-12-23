import { mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app';
import { baseConfig } from './app.config';
import { provideLiveContent, type LiveContent } from './core/content/live-content';
import { NAV_ITEMS } from './core/navigation';
import { ScrollService } from './core/services/scroll.service';

const nameOf = (button: Element) => button.getAttribute('aria-label') ?? button.textContent.trim();

/**
 * The page with content newer than its build: it cannot take over what was prerendered, so it is made again
 * out of sight and changes places with it when it is whole. Nobody sees a blank page.
 */
export async function showLivePage(live: LiveContent): Promise<void> {
  const section = NAV_ITEMS.find(({ path }) => `/${path}` === location.pathname.replace(/\/$/, ''));
  const built = document.querySelector('app-root')!;
  const fresh = document.createElement('app-root');
  // Before the built one: the ids of both are the same, and the first is the one that is found.
  Object.assign(fresh.style, { position: 'absolute', inset: '0 0 auto', visibility: 'hidden' });
  built.before(fresh);
  try {
    const app = await bootstrapApplication(
      App,
      mergeApplicationConfig(baseConfig, { providers: provideLiveContent(live) }),
    );
    await app.whenStable();
    const { scrollX, scrollY } = window;
    built.remove();
    fresh.removeAttribute('style');
    if (section?.path) {
      app.injector.get(ScrollService).scrollToSection(section.id, { smooth: false, focus: false });
    } else {
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
    }
    // A button of the built page did nothing: it is pressed in the new one.
    const pressed = (window as { pressedEarly?: Element }).pressedEarly?.closest('button');
    if (pressed && built.contains(pressed)) {
      [...fresh.querySelectorAll('button')]
        .find((button) => nameOf(button) === nameOf(pressed))
        ?.click();
    }
  } catch (error) {
    // The built page stays, to be read at least.
    fresh.remove();
    throw error;
  }
}
