---
name: Config
order: 2
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core/src/lib/services/app-config.ts'
---

# Config

**CONFIG_SERVICE** is an **InjectionToken**, giving access to the application configuration:
**apiUrl** and **defaultLanguage**. Runtime values (**RUNTIME_CONFIG**) take precedence over the
build-time **ENVIRONMENT_VALUE**.

> The base href is not part of the configuration: it comes from `&lt;base href&gt;`, set at build
> time.

## Configuration

Call **provideConfig()**. You can give it a custom **IConfigService** implementation.

```typescript
export const appConfig: ApplicationConfig = {
  providers: [provideEnvironmentConfig({ value: environment }), provideConfig()],
};
```

## Runtime configuration

**loadRuntimeConfig()** fetches **assets/config.json** and validates it with Zod before the
application starts. **provideRuntimeConfig()** then gives it to **CONFIG_SERVICE**. A value that is
empty or still a placeholder (`${...}`) is ignored and the environment value applies.

> main.ts

```typescript
loadRuntimeConfig()
  .then((runtimeConfig) =>
    bootstrapApplication(AppComponent, {
      ...appConfig,
      providers: [...appConfig.providers, provideRuntimeConfig(runtimeConfig)],
    })
  )
  .catch((err: unknown) => {
    console.error(err);
    // Nothing can be rendered without configuration: show a minimal message
    document.body.textContent = 'The application could not be started. Please try again later.';
  });
```

> assets/config.json

```json
{
  "API_URL": "${APP_API_URL}",
  "DEFAULT_LANGUAGE": "${APP_DEFAULT_LANGUAGE}"
}
```

In a Docker image based on **nginx**, a script placed in **/docker-entrypoint.d** replaces every
placeholder with the container's environment variables before nginx starts:

> runtime-config.sh

```sh
#!/bin/sh
set -eu

CONFIG=/usr/share/nginx/html/assets/config.json

envsubst < "$CONFIG" > "$CONFIG.tmp"
mv "$CONFIG.tmp" "$CONFIG"
```
