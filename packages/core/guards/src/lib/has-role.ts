import { AUTH_SERVICE } from '@mgremy/core';

import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';

export type HasRoleGuardData = {
  roles: string[];
  /** `any` (default): at least one of the roles; `all`: every role */
  mode?: 'all' | 'any' | undefined;
  /** Where an authenticated user lacking the roles is sent, `['/']` by default */
  redirectTo?: string | string[] | undefined;
};

/**
 * Check if connected user has role
 *
 * @remarks
 * This guard reads `hasRoleGuard` from the route data (as shown in the example).
 *
 * An anonymous user is sent to the login page (coming back to the requested page); an authenticated user lacking the
 * roles is redirected to `redirectTo` (`['/']` by default).
 *
 * @example
  {
    path: 'feat',
    canActivate: [hasRoleGuard],
    data: {
      hasRoleGuard: {
        mode: 'any',
        roles: [roles.Admin],
        redirectTo: ['/', 'dashboard'],
      } satisfies HasRoleGuardData,
    },
  },
 */
export const hasRoleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const data = route.data['hasRoleGuard'] as HasRoleGuardData | undefined;

  if (data === undefined || !Array.isArray(data.roles) || data.roles.length === 0) {
    throw new Error('hasRoleGuard: `data.hasRoleGuard.roles` must be set on the route');
  }

  const authService = inject(AUTH_SERVICE);

  if (authService.hasRoles(data.roles, data.mode ?? 'any')) {
    return true;
  }

  if (!authService.isAuthenticated()) {
    authService.login(state.url);
    return false;
  }

  const redirectTo = data.redirectTo ?? ['/'];

  return inject(Router).createUrlTree(Array.isArray(redirectTo) ? redirectTo : [redirectTo]);
};
