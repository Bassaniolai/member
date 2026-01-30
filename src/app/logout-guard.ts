import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from './login/login.service';
import { inject } from '@angular/core';

export const logoutGuard: CanActivateFn = (route, state) => {
  let loginService = inject(LoginService);
  let router = inject(Router);
  const isLoggedIn = loginService.getIsLoggedIn();
  if (isLoggedIn) {
    router.navigate(['/tabs/memberlist']); // redirect to login page
    return false;
  }
  return true;
};
