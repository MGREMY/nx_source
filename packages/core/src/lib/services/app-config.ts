import { ENVIRONMENT_VALUE } from './environment';
import { RUNTIME_CONFIG } from './runtime-config';

import { inject, Injectable, InjectionToken, Provider, Type } from '@angular/core';

export const CONFIG_SERVICE = new InjectionToken<IConfigService>('CONFIG_SERVICE');

export interface IConfigService {
  get apiUrl(): string;
  get defaultLanguage(): string;
}

/**
 * Runtime values (`RUNTIME_CONFIG`, see `loadRuntimeConfig`) take precedence over the build-time environment.
 *
 * The base href is not part of the configuration: it comes from `<base href>`, set at build time.
 */
@Injectable()
export class ConfigService implements IConfigService {
  private readonly _environment = inject(ENVIRONMENT_VALUE);
  private readonly _runtimeConfig = inject(RUNTIME_CONFIG, { optional: true });

  get apiUrl(): string {
    return this._runtimeConfig?.API_URL ?? this._environment.apiUrl;
  }

  get defaultLanguage(): string {
    return this._runtimeConfig?.DEFAULT_LANGUAGE ?? this._environment.defaultLanguage;
  }
}

export function provideConfig(options?: { service?: Type<IConfigService> }): Provider[] {
  return [{ provide: CONFIG_SERVICE, useClass: options?.service ?? ConfigService }];
}
