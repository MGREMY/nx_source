import { paramResolver } from './param';

import { ActivatedRouteSnapshot, Params, ResolveFn } from '@angular/router';

function resolve<T extends string | number | boolean>(
  key: string,
  defaultValue: T,
  queryParams: Params
) {
  const resolver = paramResolver(key, defaultValue)[key] as ResolveFn<T>;

  return resolver({ queryParams } as ActivatedRouteSnapshot, {} as never);
}

describe('paramResolver', () => {
  it('returns the default value when the query param is missing', () => {
    expect(resolve('pageNumber', 1, {})).toBe(1);
  });

  it('returns the default value when the query param is empty', () => {
    expect(resolve('pageNumber', 1, { pageNumber: '' })).toBe(1);
    expect(resolve('search', 'all', { search: '' })).toBe('all');
  });

  it('converts numbers, falling back to the default when invalid', () => {
    expect(resolve('pageNumber', 1, { pageNumber: '3' })).toBe(3);
    expect(resolve('pageNumber', 1, { pageNumber: 'abc' })).toBe(1);
  });

  it('converts booleans', () => {
    expect(resolve('archived', false, { archived: 'true' })).toBe(true);
    expect(resolve('archived', true, { archived: 'false' })).toBe(false);
  });
});
