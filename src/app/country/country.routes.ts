import { Routes } from '@angular/router';
import { CountryLayout } from './layouts/CountryLayout/CountryLayout';
import { ByCapitalPage } from './pages/by-capital-page/by-capital-page';
import { ByRegionPage } from './pages/by-region-page/by-region-page';

export const countryRoutes: Routes = [
  {
    path: '',
    component: CountryLayout,
    children: [
      {
        path: 'by-capital',
        component: ByCapitalPage,
      },
      {
        path: '**',
        redirectTo: 'by-capital',
      },
      {
        path: 'by-region',
        component: ByRegionPage,
      },
    ],
  },
];

export default countryRoutes;
