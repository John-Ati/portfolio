import { Routes } from '@angular/router';
import { NAV_ITEMS } from './core/navigation';

/** The portfolio is one lazy-loaded page; every section also has its own clean URL. */
const loadHomePage = () => import('./features/home/home-page').then((m) => m.HomePage);

export const routes: Routes = [
  ...NAV_ITEMS.map((item) => ({
    path: item.path,
    pathMatch: 'full' as const,
    loadComponent: loadHomePage,
    data: { section: item.id },
  })),
  { path: '**', redirectTo: '' },
];
