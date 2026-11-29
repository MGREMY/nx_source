---
name: Auth
order: 3
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core/src/lib/services/auth.ts'
---

# Auth

**AUTH_SERVICE** is an **InjectionToken**, providing a way to handle authentication in the
application.

The default implementation works with a **BFF** (Backend For Frontend): the session lives in an
HttpOnly cookie managed by the BFF, the browser never holds a token. An app initializer loads the
session's user from the BFF before the first render.

## Configuration

Call **provideAuthConfig()** next to **provideHttpClient()**. Requests to the API carry the session
cookie; enable the anti-forgery header expected by the BFF with **withXsrfConfiguration()**.

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withXsrfConfiguration({ headerName: 'X-XSRF-TOKEN', cookieName: 'XSRF-TOKEN' })
    ),
    provideAuthConfig(),
  ],
};
```

### Parameters

|   name   |          type          |  default value  |
| :------: | :--------------------: | :-------------: |
| service  | **Type<IAuthService>** | **AuthService** |
| userUrl  |       **string**       |  **/bff/user**  |
| loginUrl |       **string**       | **/bff/login**  |

- **userUrl** returns the session's user (`sub`, `name`, `email`, `roles`, `logoutUrl`), or **401**
  when there is no session.
- **loginUrl** starts the login flow and comes back to its **returnUrl** query parameter.

## Usage

```typescript
const authService = inject(AUTH_SERVICE);

authService.isAuthenticated(); // Signal<boolean>
authService.user(); // Signal<BffUser | undefined>
authService.hasRoles(['admin', 'editor'], 'any');
authService.login('/dashboard'); // back to /dashboard after the login, current page by default
authService.logout(); // follows the logoutUrl given by the BFF
```
