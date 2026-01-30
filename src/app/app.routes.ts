import { Routes } from '@angular/router';
import { LoginPage } from './login/login.page';
import { RegisterPage } from './register/register.page';
import { TabsPage } from './tabs/tabs.page';
import { loginGuard } from './login-guard';
import { logoutGuard } from './logout-guard';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  // {
  //   path: 'member',
  //   loadComponent: () =>
  //     import('./member/member.page').then((m) => m.MemberlistPage),
  // },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
    canActivate: [loginGuard]  // 需要登入才能訪問
  },
  {
    path: 'tasklist/:memberId/:memberName',
    loadComponent: () =>
      import('./tasklist/tasklist.page').then((m) => m.TasklistPage),
    canActivate: [loginGuard]  // 需要登入才能訪問
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'aboutus',
    loadComponent: () =>
      import('./aboutus/aboutus.page').then((m) => m.AboutusPage),
  },
];
