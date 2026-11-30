
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'editor',
    loadComponent: () =>
      import(
        './features/editor/components/map-canvas/map-canvas'
      ).then(m => m.MapCanvas)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
