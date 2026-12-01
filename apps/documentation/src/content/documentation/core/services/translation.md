---
name: Translation
order: 5
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core/src/lib/services/translation.ts'
---

# Translation

**TRANSLATION_SERVICE** is an **InjectionToken**, handling the current language and the translations
of the application.

## Configuration

Call **provideTranslationConfig()**. It requires **provideHttpClient()**, **provideConfig()** and
**provideStorageConfig()**. You can give it a custom **ITranslationService** implementation.

> The default implementation uses [ngx-translate](https://ngx-translate.org) as a backend.

```typescript
import localeEn from '@angular/common/locales/en';
import localeFr from '@angular/common/locales/fr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideTranslationConfig({
      languages: [
        { code: 'en-US', locale: localeEn },
        { code: 'fr-FR', locale: localeFr },
      ],
    }),
  ],
};
```

An app initializer loads the current language before the first render: the stored choice, then
**defaultLanguage** from **CONFIG_SERVICE**, then the first available language. The `lang` attribute
of `&lt;html&gt;` follows the current language.

### Parameters

|   name    |             type              |     default value      |
| :-------: | :---------------------------: | :--------------------: |
|  service  | **Type<ITranslationService>** | **TranslationService** |
| languages |   **TranslationLanguage[]**   |  **en-US**, **fr-FR**  |
|   path    |          **string**           |       **i18n/**        |

- Each language code is also the name of its translation file: **i18n/en-US.json**. The files are
  loaded relative to the base href, through **HttpBackend** (the application interceptors do not
  apply to them).
- The **locale** of a language (`@angular/common/locales/*`) is registered for the pipes (date,
  number...).

## Usage

```typescript
const translationService = inject(TRANSLATION_SERVICE);

translationService.currentLanguage(); // Signal<string>
translationService.setLanguage('fr-FR'); // ignored (with a warning) when not in `languages`
translationService.instant('some.key', { name: 'John' });
```
