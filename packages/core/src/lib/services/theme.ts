import { STORAGE_SERVICE } from './storage';

import { DOCUMENT } from '@angular/common';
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

export const THEME_SERVICE = new InjectionToken<IThemeService>('THEME_SERVICE');

export type Theme = 'light' | 'dark';

export interface IThemeService {
  readonly theme: Signal<Theme>;

  /** Applies the current theme; called by an app initializer, before the first render */
  init(): void;
  getTheme(): Theme;
  setTheme(value: Theme): void;
  toggle(): void;
}

/** Stores the theme and sets the `dark` or `light` class on `<html>` (the latter overrides a dark system preference) */
@Injectable()
export class ThemeService implements IThemeService {
  private readonly _storageService = inject(STORAGE_SERVICE);
  private readonly _document = inject(DOCUMENT);
  private readonly _storageKeys = {
    theme: 'theme.current',
  };

  private readonly _theme = signal<Theme>(this.getTheme());
  readonly theme = this._theme.asReadonly();

  init(): void {
    this._apply(this._theme());
  }

  /** Stored theme, or the system preference when the user never chose one */
  getTheme(): Theme {
    const storageValue = this._storageService.getItem(this._storageKeys.theme);

    if (storageValue === 'light' || storageValue === 'dark') {
      return storageValue;
    }

    return this._document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  setTheme(value: Theme): void {
    this._storageService.setItem(this._storageKeys.theme, value);
    this._theme.set(value);
    this._apply(value);
  }

  toggle(): void {
    this.setTheme(this._theme() === 'dark' ? 'light' : 'dark');
  }

  private _apply(value: Theme): void {
    this._document.documentElement.classList.toggle('dark', value === 'dark');
    this._document.documentElement.classList.toggle('light', value === 'light');
  }
}

/** Requires `provideStorageConfig()` */
export function provideThemeConfig(options?: {
  service?: Type<IThemeService>;
}): (Provider | EnvironmentProviders)[] {
  return [
    { provide: THEME_SERVICE, useClass: options?.service ?? ThemeService },
    provideAppInitializer(() => inject(THEME_SERVICE).init()),
  ];
}
