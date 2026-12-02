import { environment } from '../environments/environment';
import { AppExamples } from './components/app-examples';
import { AppMetadata } from './components/app-metadata';
import { AppPalette } from './components/app-palette';
import { AppPlayground } from './components/app-playground';

import {
  provideConfig,
  provideEnvironmentConfig,
  provideStorageConfig,
  provideThemeConfig,
} from '@mgremy/core';

import { provideNgIconsConfig } from '@ng-icons/core';

import { provideContent, withMarkdownRenderer } from '@analogjs/content';
import { withShikiHighlighter } from '@analogjs/content/shiki-highlighter';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import { isPlatformBrowser } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  Injector,
  PLATFORM_ID,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { withComponentInputBinding } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideClientHydration(),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch(), withInterceptors([requestContextInterceptor])),
    provideFileRouter(withComponentInputBinding()),
    provideContent(withMarkdownRenderer(), withShikiHighlighter()),
    provideNgIconsConfig({
      size: '16px',
    }),
    provideAppInitializer(() => {
      const initializerFn = initializeCustomElements(inject(Injector), inject(PLATFORM_ID));
      return initializerFn();
    }),
    provideEnvironmentConfig({ value: environment }),
    provideConfig(),
    provideStorageConfig(),
    provideThemeConfig(),
  ],
};

export function initializeCustomElements(
  injector: Injector,
  platform: object
): () => Promise<void> {
  return async () => {
    if (isPlatformBrowser(platform)) {
      const { createCustomElement } = await import('@angular/elements');

      if (!customElements.get('app-examples')) {
        customElements.define(
          'app-examples',
          createCustomElement(AppExamples, { injector: injector })
        );
      }

      if (!customElements.get('app-palette')) {
        customElements.define(
          'app-palette',
          createCustomElement(AppPalette, { injector: injector })
        );
      }

      if (!customElements.get('app-playground')) {
        customElements.define(
          'app-playground',
          createCustomElement(AppPlayground, { injector: injector })
        );
      }

      if (!customElements.get('app-metadata')) {
        customElements.define(
          'app-metadata',
          createCustomElement(AppMetadata, { injector: injector })
        );
      }
    }
  };
}
