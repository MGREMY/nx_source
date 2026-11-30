import { CONFIG_SERVICE, IConfigService, provideConfig } from './app-config';
import { provideEnvironmentConfig } from './environment';
import { provideRuntimeConfig } from './runtime-config';

import { TestBed } from '@angular/core/testing';

const environment = { production: true, apiUrl: '/api', defaultLanguage: 'en-US' };

describe('ConfigService', () => {
  it('uses the environment without runtime configuration', () => {
    TestBed.configureTestingModule({
      providers: [provideEnvironmentConfig({ value: environment }), provideConfig()],
    });
    const config = TestBed.inject(CONFIG_SERVICE) as IConfigService;

    expect(config.apiUrl).toBe('/api');
    expect(config.defaultLanguage).toBe('en-US');
  });

  it('prefers the runtime values that are set', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEnvironmentConfig({ value: environment }),
        provideRuntimeConfig({ API_URL: '/api/v2', DEFAULT_LANGUAGE: undefined }),
        provideConfig(),
      ],
    });
    const config = TestBed.inject(CONFIG_SERVICE) as IConfigService;

    expect(config.apiUrl).toBe('/api/v2');
    expect(config.defaultLanguage).toBe('en-US');
  });
});
