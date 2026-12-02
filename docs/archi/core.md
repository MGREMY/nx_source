# Core

> **Read this when** you touch a service, a guard, a pipe, a resolver, a validator, a model or a
> utility of `@mgremy/core`.

## Entry points

| Entry point               | Content                                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `@mgremy/core`            | Services (environment, config, runtime config, auth, storage, theme, translation), `PaginationContainer`, `uniqueId` |
| `@mgremy/core/guards`     | `authGuard`, `notAuthGuard`, `hasRoleGuard`                                                                          |
| `@mgremy/core/pipes`      | `arrayFilter`, `localizedDate`, `enumKeyValuePair`, `firstLetterUpper`                                               |
| `@mgremy/core/resolvers`  | `paramResolver`                                                                                                      |
| `@mgremy/core/validators` | `controlMatchValidator`                                                                                              |
| `@mgremy/core/models`     | API models aligned on the back: `ProblemResponse` (RFC 9457), pagination, filters                                    |
| `@mgremy/core/types`      | Form typing helpers                                                                                                  |
| `@mgremy/core/utils`      | `hasProperty`, `toURLSearchParams`, `zParse`                                                                         |

The models follow the API of the backend template (`my-app_back`): change them together.

## Services

Each service is an interface, a token and a default implementation, registered by its
`provide*Config()` function:

```typescript
export const THEME_SERVICE = new InjectionToken<IThemeService>('THEME_SERVICE');

export function provideThemeConfig(options?: {
  service?: Type<IThemeService>;
}): (Provider | EnvironmentProviders)[] {
  return [
    { provide: THEME_SERVICE, useClass: options?.service ?? ThemeService },
    provideAppInitializer(() => inject(THEME_SERVICE).init()),
  ];
}
```

- Register with `useClass` on the token, never `providedIn: 'root'` on the class: there is one
  instance, reached through the token only. Inject `THEME_SERVICE`, never `ThemeService`.
- The options always accept a custom implementation (`service`), plus the settings of the service
  with their defaults (`userUrl: '/bff/user'`).
- Work needed before the first render (loading the user, the language, applying the theme) runs in
  an app initializer calling `init()`.
- State is exposed as read-only signals (`theme`, `user`, `currentLanguage`).

### Configuration

- `ENVIRONMENT_VALUE`: build-time defaults (`production`, `apiUrl`, `defaultLanguage`), from the
  environment files.
- `loadRuntimeConfig()` fetches `assets/config.json` before the bootstrap and validates it with Zod;
  `provideRuntimeConfig()` gives it to `CONFIG_SERVICE`. Empty values and placeholders (`${...}`)
  are ignored.
- `CONFIG_SERVICE` exposes `apiUrl` and `defaultLanguage` only, runtime values first.

### Authentication

The authentication goes through a BFF (Backend For Frontend): the session is an HttpOnly cookie, the
browser never holds a token. `AUTH_SERVICE` loads the user from `/bff/user` (401 when there is no
session) and redirects to `/bff/login?returnUrl=...`. The application adds `withXsrfConfiguration()`
for the anti-forgery header. The API is not localized: there is no language header.

## Guards

- `authGuard`: anonymous users go to `login()`, back to the requested page afterwards.
- `notAuthGuard`: authenticated users go to `data.notAuthGuard.returnPath` (`['/']` by default).
- `hasRoleGuard`: anonymous users go to `login()`, users without the roles to
  `data.hasRoleGuard.redirectTo` (`['/']` by default).

## Documentation

Each entry point has its page in `apps/documentation/src/content/documentation/core/`: update it
with the API.
