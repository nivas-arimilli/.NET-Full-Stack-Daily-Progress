import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models';
export const authGuard: CanActivateFn = (_route, state) => {
 const auth = inject(AuthService); const router = inject(Router);
 if (!auth.isLoggedIn()) return router.createUrlTree(['/login'], {queryParams:{returnUrl:state.url}});
 return true;
};
export const roleGuard = (role: UserRole): CanActivateFn => () => {
 const auth = inject(AuthService); const router = inject(Router);
 if (!auth.isLoggedIn()) return router.createUrlTree(['/login']);
 return auth.hasRole(role) ? true : router.createUrlTree(['/unauthorized']);
};
