import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'country',
    loadChildren: () => import('./country/country.routes'),
    //todo lo que venga detrás de/country lo va a manejar el otro archivo de rutas.
  },
  {
    path: '**',
    redirectTo: '',
  },
];
