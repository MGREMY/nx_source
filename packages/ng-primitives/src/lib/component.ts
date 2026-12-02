import { inject, InjectionToken, type ValueProvider } from '@angular/core';

/**
 * Application-wide defaults of a directive: `provide` overrides them (in the application providers), `inject` reads
 * them (in the directive, as default values of its inputs).
 */
export function createMgConfig<const T extends object>(
  name: string,
  defaultConfig: T
): [provider: (config: Partial<T>) => ValueProvider, injector: () => T] {
  const token = new InjectionToken<T>(`Mg${name}Config`);

  const provideConfig = (config: Partial<T>): ValueProvider => ({
    provide: token,
    useValue: { ...defaultConfig, ...config },
  });

  const injectConfig = (): T => inject(token, { optional: true }) ?? defaultConfig;

  return [provideConfig, injectConfig];
}
