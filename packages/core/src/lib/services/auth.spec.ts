import { AUTH_SERVICE, BffUser, IAuthService, provideAuthConfig } from './auth';

import { DOCUMENT } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideLocationMocks } from '@angular/common/testing';
import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

const user: BffUser = {
  sub: '1',
  email: 'jane@example.com',
  roles: ['admin'],
  logoutUrl: '/bff/logout?sid=1',
};

let http: HttpTestingController;

/** The app initializer loads the user at startup: that first request answers 401 (anonymous) */
function setup(options?: Parameters<typeof provideAuthConfig>[0]) {
  const location = { href: '', pathname: '/users', search: '?page=2' };

  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideLocationMocks(),
      provideAuthConfig(options),
      // The login and logout redirect the browser: record the target instead
      { provide: DOCUMENT, useValue: { location } },
    ],
  });

  const service = TestBed.inject(AUTH_SERVICE) as IAuthService;
  http = TestBed.inject(HttpTestingController);
  http
    .expectOne(options?.userUrl ?? '/bff/user')
    .flush(null, { status: 401, statusText: 'Unauthorized' });

  return { service, http, location };
}

async function signIn(service: IAuthService, http: HttpTestingController, url = '/bff/user') {
  const init = firstValueFrom(service.init());
  http.expectOne(url).flush(user);
  await init;
}

describe('AuthService', () => {
  afterEach(() => http.verify());

  it('loads the session user', async () => {
    const { service, http } = setup();

    await signIn(service, http);

    expect(service.isAuthenticated()).toBe(true);
    expect(service.user()).toEqual(user);
  });

  it('uses the configured user url', async () => {
    const { service, http } = setup({ userUrl: '/auth/me' });

    await signIn(service, http, '/auth/me');

    expect(service.isAuthenticated()).toBe(true);
  });

  it('is anonymous on 401, without logging an error', async () => {
    const { service, http } = setup();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const init = firstValueFrom(service.init());
    http.expectOne('/bff/user').flush(null, { status: 401, statusText: 'Unauthorized' });
    await init;

    expect(service.isAuthenticated()).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('is anonymous and logs the error on any other failure', async () => {
    const { service, http } = setup();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const init = firstValueFrom(service.init());
    http.expectOne('/bff/user').flush(null, { status: 500, statusText: 'Server error' });
    await init;

    expect(service.isAuthenticated()).toBe(false);
    expect(consoleError).toHaveBeenCalled();
  });

  it('checks roles in "any" and "all" modes', async () => {
    const { service, http } = setup();

    await signIn(service, http);

    expect(service.hasRoles('admin')).toBe(true);
    expect(service.hasRoles(['admin', 'other'], 'any')).toBe(true);
    expect(service.hasRoles(['admin', 'other'], 'all')).toBe(false);
  });

  it('logs in, coming back to the given route or to the current page', () => {
    const { service, location } = setup({ loginUrl: '/auth/login' });

    service.login('/dashboard');
    expect(location.href).toBe(`/auth/login?returnUrl=${encodeURIComponent('/dashboard')}`);

    service.login();
    expect(location.href).toBe(`/auth/login?returnUrl=${encodeURIComponent('/users?page=2')}`);
  });

  it('logs out through the url given by the BFF, and clears the user', async () => {
    const { service, http, location } = setup();
    await signIn(service, http);

    service.logout();
    expect(location.href).toBe('/bff/logout?sid=1');

    service.clear();
    expect(service.isAuthenticated()).toBe(false);
  });

  it('is anonymous after the app initializer when there is no session', async () => {
    const { service } = setup();

    await TestBed.inject(ApplicationInitStatus).donePromise;

    expect(service.isAuthenticated()).toBe(false);
  });
});
