import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'nueva-publicacion',
    loadComponent: () => import('./pages/nueva-publicacion/nueva-publicacion.page').then((m) => m.NuevaPublicacionPage),
  },
];
