import { InjectionToken, Provider } from '@angular/core';

export const ENVIRONMENT_VALUE = new InjectionToken<IEnvironment>('ENVIRONMENT_VALUE');

/** Build-time values; `apiUrl` and `defaultLanguage` can be overridden at runtime (see `loadRuntimeConfig`) */
export interface IEnvironment {
  production: boolean;
  apiUrl: string;
  defaultLanguage: string;
}

export function provideEnvironmentConfig(options: { value: IEnvironment }): Provider[] {
  return [{ provide: ENVIRONMENT_VALUE, useValue: options.value }];
}
