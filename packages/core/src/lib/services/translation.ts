import { CONFIG_SERVICE } from './app-config';
import { STORAGE_SERVICE } from './storage';

import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { DOCUMENT, registerLocaleData } from '@angular/common';
import localeEn from '@angular/common/locales/en';
import localeFr from '@angular/common/locales/fr';
import {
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
import { map, Observable, tap } from 'rxjs';

export const TRANSLATION_SERVICE = new InjectionToken<ITranslationService>('TRANSLATION_SERVICE');
export const TRANSLATION_LANGUAGES = new InjectionToken<readonly string[]>('TRANSLATION_LANGUAGES');

export type TranslationLanguage = {
  /** BCP 47 code, also the name of the translation file (`<path><code>.json`) */
  code: string;
  /** Angular locale data (`@angular/common/locales/*`), registered for the pipes (date, number...) */
  locale?: unknown;
};

export interface ITranslationService {
  readonly currentLanguage: Signal<string>;
  readonly languages: readonly string[];

  /** Loads the current language; returned to an app initializer so that the first render is translated */
  init(): Observable<void>;
  setLanguage(code: string): void;

  instant(key: string, params?: Record<string, string>): string;
  instant(key: string[], params?: Record<string, string>): string[];
  instant(key: string | string[], params?: Record<string, string>): string | string[];
}

@Injectable()
export class TranslationService implements ITranslationService {
  private readonly _storageService = inject(STORAGE_SERVICE);
  private readonly _configService = inject(CONFIG_SERVICE);
  private readonly _translateService = inject(TranslateService);
  private readonly _document = inject(DOCUMENT);

  protected readonly _storageKeys = {
    lang: 'translation.lang',
  };

  readonly languages = inject(TRANSLATION_LANGUAGES);

  protected readonly _currentLanguage = signal(this._resolveInitialLanguage());
  readonly currentLanguage = this._currentLanguage.asReadonly();

  /** Last language asked for: a request completing after a newer selection must not overwrite it */
  private _requestedLanguage?: string;

  init(): Observable<void> {
    return this._use(this._currentLanguage());
  }

  setLanguage(code: string): void {
    if (!this.languages.includes(code)) {
      console.warn(`Unknown language "${code}"`);
      return;
    }

    this._use(code).subscribe({
      error: (error: unknown) => console.error(`Could not load the "${code}" translations`, error),
    });
  }

  instant(key: string, params?: Record<string, string>): string;
  instant(key: string[], params?: Record<string, string>): string[];
  instant(key: string | string[], params?: Record<string, string>): string | string[] {
    return this._translateService.instant(key, params);
  }

  /** The language is only committed (signal, storage, `<html lang>`) once its translations are loaded */
  private _use(code: string): Observable<void> {
    this._requestedLanguage = code;

    return this._translateService.use(code).pipe(
      tap(() => {
        if (this._requestedLanguage !== code) return;

        this._currentLanguage.set(code);
        this._storageService.setItem(this._storageKeys.lang, code);
        this._document.documentElement.lang = code;
      }),
      map(() => void 0)
    );
  }

  /** Stored language, then the configured default, then the first available language */
  private _resolveInitialLanguage(): string {
    const stored = this._storageService.getItem(this._storageKeys.lang);
    if (stored !== undefined && this.languages.includes(stored)) return stored;

    const configured = this._configService.defaultLanguage;
    if (this.languages.includes(configured)) return configured;

    return this.languages[0] ?? configured;
  }
}

/**
 * Provides the translations ([ngx-translate](https://ngx-translate.org)), loaded from `<path><code>.json`.
 *
 * Requires `provideHttpClient()`, `provideConfig()` and `provideStorageConfig()`. The translation files are loaded
 * through `HttpBackend`: the application interceptors do not apply to them.
 *
 * @param options.languages - Available languages, `en-US` and `fr-FR` by default
 * @param options.path - Folder of the translation files, relative to the base href (`i18n/` by default)
 */
export function provideTranslationConfig(options?: {
  service?: Type<ITranslationService>;
  languages?: TranslationLanguage[];
  path?: string;
}): (Provider | EnvironmentProviders)[] {
  const languages = options?.languages ?? [
    { code: 'en-US', locale: localeEn },
    { code: 'fr-FR', locale: localeFr },
  ];

  for (const language of languages) {
    if (language.locale !== undefined) registerLocaleData(language.locale);
  }

  return [
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: options?.path ?? 'i18n/',
        suffix: '.json',
        useHttpBackend: true,
      }),
    }),
    { provide: TRANSLATION_LANGUAGES, useValue: languages.map((language) => language.code) },
    { provide: TRANSLATION_SERVICE, useClass: options?.service ?? TranslationService },
    provideAppInitializer(() => inject(TRANSLATION_SERVICE).init()),
  ];
}
