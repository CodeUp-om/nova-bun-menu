import { Routes } from '@angular/router';

import { CafeLayout } from './layouts/cafe-layout/cafe-layout';

import { Menu } from './pages/menu/menu';
import { OpeningHoursPage } from './pages/opening-hours/opening-hours';
import { BranchesPage } from './pages/branches/branches';
import { ContactPage } from './pages/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: CafeLayout,
    children: [
      {
        path: '',
        component: Menu,
      },
      {
        path: 'opening-hours',
        component: OpeningHoursPage,
      },
      {
        path: 'branches',
        component: BranchesPage,
      },
      {
        path: 'contact',
        component: ContactPage,
      },
    ],
  },

  {
    path: '**',
    redirectTo: '',
  },
];
