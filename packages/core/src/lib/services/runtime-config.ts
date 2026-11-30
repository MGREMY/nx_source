import { InjectionToken, ValueProvider } from '@angular/core';
import * as z from 'zod';

/**
 * A runtime value: a placeholder left untouched (`${APP_API_URL}`, dev server or variable not set) or an empty string
 * is ignored, so that the build-time environment applies.
 */
const ZRuntimeValue = z
  .string()
  .optional()
  .transform((value) =>
    value === undefined || value === '' || value.startsWith('${') ? undefined : value
  );

/**
 * Values read at startup from `assets/config.json`.
 *
 * In the Docker image, the placeholders of that file (`${APP_*}`) are replaced by the container's environment
 * variables. A value that is still a placeholder or empty is ignored and the environment value is used instead.
 */
export const ZRuntimeConfig = z.object({
  API_URL: ZRuntimeValue,
  DEFAULT_LANGUAGE: ZRuntimeValue,
});

export type RuntimeConfig = z.infer<typeof ZRuntimeConfig>;

export const RUNTIME_CONFIG = new InjectionToken<RuntimeConfig>('RUNTIME_CONFIG');

/**
 * Loads and validates the runtime configuration, before bootstrapping the application.
 *
 * @example
  loadRuntimeConfig()
    .then((config) =>
      bootstrapApplication(App, {
        ...appConfig,
        providers: [...appConfig.providers, provideRuntimeConfig(config)],
      })
    )
    .catch((error) => showStartupError(error));
 */
export async function loadRuntimeConfig(url = 'assets/config.json'): Promise<RuntimeConfig> {
  const response = await fetch(url, { cache: 'no-cache' });

  if (!response.ok) {
    throw new Error(`Unable to load ${url} (HTTP ${response.status})`);
  }

  return ZRuntimeConfig.parse(await response.json());
}

export function provideRuntimeConfig(value: RuntimeConfig): ValueProvider {
  return { provide: RUNTIME_CONFIG, useValue: value };
}
