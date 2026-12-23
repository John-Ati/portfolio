import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { readLiveContent } from './app/core/content/live-content';

const live = readLiveContent(document);
const started = live
  ? import('./app/live-page').then(({ showLivePage }) => showLivePage(live))
  : bootstrapApplication(App, appConfig);
started.catch((err) => console.error(err));
