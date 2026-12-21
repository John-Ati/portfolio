import { InjectionToken } from '@angular/core';
import { GENERATED_SITE_CONFIG } from './site-config.generated';
import type { SiteConfig } from './site-config.model';

export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => GENERATED_SITE_CONFIG,
});
