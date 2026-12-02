---
name: Overview
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core/src/lib/services'
---

# Services

**@mgremy/core** provides services used by the rest of the library (guards, pipes...). Each one is
an **InjectionToken** with a default implementation, registered by its `provide*Config()` function
in **app.config.ts**, which can also take your own implementation.

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideEnvironmentConfig({ value: environment }),
    provideConfig(),
    provideStorageConfig(),
    provideThemeConfig(),
    provideTranslationConfig(),
    provideAuthConfig(),
  ],
};
```

- [ENVIRONMENT_VALUE](/documentation/core/services/environment)
- [CONFIG_SERVICE](/documentation/core/services/config)
- [AUTH_SERVICE](/documentation/core/services/auth)
- [STORAGE_SERVICE](/documentation/core/services/storage)
- [THEME_SERVICE](/documentation/core/services/theme)
- [TRANSLATION_SERVICE](/documentation/core/services/translation)
