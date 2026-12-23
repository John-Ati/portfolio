import type { Provider } from '@angular/core';
import {
  SITE_CONFIG,
  siteConfigOf,
  type PublishedContact,
  type PublishedFile,
} from '../config/site-config';
import { PORTFOLIO_CONTENT, type PortfolioContent } from './portfolio-content';

/** What the admin panel published after this build. */
export interface LiveContent {
  readonly content: PortfolioContent & { readonly contact: PublishedContact };
  readonly files: readonly PublishedFile[];
}

/** `functions/[[path]].js` leaves it in the page, only when it is not what the page was built with. */
export function readLiveContent(document: Document): LiveContent | null {
  const text = document.getElementById('live-content')?.textContent;
  if (!text) return null;
  try {
    return JSON.parse(text) as LiveContent;
  } catch {
    return null;
  }
}

export const provideLiveContent = ({ content, files }: LiveContent): Provider[] => [
  { provide: PORTFOLIO_CONTENT, useValue: content },
  { provide: SITE_CONFIG, useValue: siteConfigOf(content.contact, files) },
];
