import { DOCUMENT, Location } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  computed,
  EnvironmentProviders,
  inject,
  Injectable,
  InjectionToken,
  provideAppInitializer,
  Provider,
  Signal,
  signal,
  Type,
} from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';

export const AUTH_SERVICE = new InjectionToken<IAuthService>('AUTH_SERVICE');
export const AUTH_CONFIG = new InjectionToken<AuthConfig>('AUTH_CONFIG');

/** BFF endpoints. The session lives in an HttpOnly cookie handled by the BFF: the browser never sees a token. */
export interface AuthConfig {
  /** Returns the session's user, 401 when there is no session */
  userUrl: string;
  /** Starts the login flow, then redirects to the `returnUrl` query parameter */
  loginUrl: string;
}

/** User returned by the BFF user endpoint */
export interface BffUser {
  sub: string;
  name?: string | undefined;
  email?: string | undefined;
  roles: string[] | undefined;
  /** Logout URL given by the BFF (it carries the session id and the anti-forgery value) */
  logoutUrl: string;
}

export interface IAuthService {
  readonly user: Signal<BffUser | undefined>;
  readonly isAuthenticated: Signal<boolean>;

  /** Loads the session's user; called by an app initializer, never errors */
  init(): Observable<void>;

  hasRoles(roles: string): boolean;
  hasRoles(roles: string[], mode: 'any' | 'all'): boolean;

  /** Redirects to the BFF login, coming back to `routerUrl` (an app route) or, by default, to the current page */
  login(routerUrl?: string): void;

  logout(): void;

  /** Forgets the user without calling the BFF (e.g. after a 401 from the API) */
  clear(): void;
}

@Injectable()
export class AuthService implements IAuthService {
  private readonly _http = inject(HttpClient);
  private readonly _location = inject(Location);
  private readonly _document = inject(DOCUMENT);
  private readonly _config = inject(AUTH_CONFIG);

  private readonly _user = signal<BffUser | undefined>(undefined);

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== undefined);

  /**
   * Loads the session's user. Never errors: without a usable session the user is considered anonymous.
   * A 401 is the normal "no session" answer; any other failure is logged.
   */
  init(): Observable<void> {
    return this._http.get<BffUser>(this._config.userUrl).pipe(
      tap((user) => this._user.set(user)),
      catchError((error: unknown) => {
        if (!(error instanceof HttpErrorResponse && error.status === 401)) {
          console.error('Unable to load the session user', error);
        }

        this._user.set(undefined);
        return of(undefined);
      }),
      map(() => void 0)
    );
  }

  hasRoles(roles: string): boolean;
  hasRoles(roles: string[], mode: 'any' | 'all'): boolean;
  hasRoles(roles: string | string[], mode: 'any' | 'all' = 'any'): boolean {
    const userRoles = this._user()?.roles ?? [];

    if (!Array.isArray(roles)) {
      return userRoles.includes(roles);
    }

    return mode === 'any'
      ? roles.some((role) => userRoles.includes(role))
      : roles.every((role) => userRoles.includes(role));
  }

  login(routerUrl?: string): void {
    const location = this._document.location;
    const returnUrl =
      routerUrl !== undefined
        ? this._location.prepareExternalUrl(routerUrl)
        : `${location.pathname}${location.search}`;

    location.href = `${this._config.loginUrl}?returnUrl=${encodeURIComponent(returnUrl)}`;
  }

  logout(): void {
    const user = this._user();
    if (user) this._document.location.href = user.logoutUrl;
  }

  clear(): void {
    this._user.set(undefined);
  }
}

/**
 * Provides the BFF authentication. Requires `provideHttpClient()` in the application.
 *
 * @param options.userUrl - Defaults to `/bff/user`
 * @param options.loginUrl - Defaults to `/bff/login`
 */
export function provideAuthConfig(options?: {
  service?: Type<IAuthService>;
  userUrl?: string;
  loginUrl?: string;
}): (Provider | EnvironmentProviders)[] {
  return [
    {
      provide: AUTH_CONFIG,
      useValue: {
        userUrl: options?.userUrl ?? '/bff/user',
        loginUrl: options?.loginUrl ?? '/bff/login',
      } satisfies AuthConfig,
    },
    { provide: AUTH_SERVICE, useClass: options?.service ?? AuthService },
    provideAppInitializer(() => inject(AUTH_SERVICE).init()),
  ];
}
