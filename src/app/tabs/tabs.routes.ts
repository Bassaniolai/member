import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { loginGuard } from '../login-guard';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'member',
        loadComponent: () =>
          import('../member/member.page').then((m) => m.MemberlistPage),
        // canActivate: [loginGuard],
      },
      {
        path: 'aboutus',
        loadComponent: () =>
          import('../aboutus/aboutus.page').then((m) => m.AboutusPage),
        // canActivate: [loginGuard],
      },
      // {
      //   path: 'tab3',
      //   loadComponent: () =>
      //     import('../tab3/tab3.page').then((m) => m.Tab3Page),
      // },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full',
  },
];
