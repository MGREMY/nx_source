import { ZRuntimeConfig } from './runtime-config';

describe('ZRuntimeConfig', () => {
  it('keeps the values set by the container', () => {
    expect(ZRuntimeConfig.parse({ API_URL: '/api/v2', DEFAULT_LANGUAGE: 'en-US' })).toEqual({
      API_URL: '/api/v2',
      DEFAULT_LANGUAGE: 'en-US',
    });
  });

  it('ignores placeholders left by the dev server and empty values (unset variables)', () => {
    expect(ZRuntimeConfig.parse({ API_URL: '${APP_API_URL}', DEFAULT_LANGUAGE: '' })).toEqual({
      API_URL: undefined,
      DEFAULT_LANGUAGE: undefined,
    });
  });

  it('tolerates missing keys', () => {
    expect(ZRuntimeConfig.parse({})).toEqual({ API_URL: undefined, DEFAULT_LANGUAGE: undefined });
  });
});
