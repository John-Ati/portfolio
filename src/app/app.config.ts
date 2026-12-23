import {
  ApplicationConfig,
  mergeApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
  withIncrementalHydration,
} from '@angular/platform-browser';

/** What every way of starting the page needs. */
export const baseConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes)],
};

/** Takes over the prerendered page. */
export const appConfig: ApplicationConfig = mergeApplicationConfig(baseConfig, {
  providers: [provideClientHydration(withEventReplay(), withIncrementalHydration())],
});
