import { STORAGE_SERVICE } from './storage';
import { IThemeService, provideThemeConfig, THEME_SERVICE } from './theme';

import { DOCUMENT } from '@angular/common';
import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';

async function setup(options: { stored?: string; prefersDark?: boolean }) {
  window.document.documentElement.classList.remove('dark', 'light');

  const storage = new Map<string, string>(
    options.stored ? [['theme.current', options.stored]] : []
  );

  TestBed.configureTestingModule({
    providers: [
      provideThemeConfig(),
      {
        provide: STORAGE_SERVICE,
        useValue: {
          getItem: (key: string) => storage.get(key),
          setItem: (key: string, value: string) => storage.set(key, value),
        },
      },
    ],
  });

  // jsdom has no matchMedia: stub the system preference before the service reads it
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: options.prefersDark ?? false }) as MediaQueryList)
  );

  const document = TestBed.inject(DOCUMENT);

  await TestBed.inject(ApplicationInitStatus).donePromise;

  return {
    service: TestBed.inject(THEME_SERVICE) as IThemeService,
    root: document.documentElement,
    storage,
  };
}

describe('ThemeService', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('applies the stored theme at startup', async () => {
    const { service, root } = await setup({ stored: 'dark' });

    expect(service.theme()).toBe('dark');
    expect(root.classList.contains('dark')).toBe(true);
  });

  it('follows the system preference when no theme is stored', async () => {
    const { service, root } = await setup({ prefersDark: true });

    expect(service.theme()).toBe('dark');
    expect(root.classList.contains('dark')).toBe(true);
  });

  it('toggles and stores the theme', async () => {
    const { service, root, storage } = await setup({ stored: 'dark' });

    service.toggle();

    expect(service.theme()).toBe('light');
    expect(root.classList.contains('dark')).toBe(false);
    expect(root.classList.contains('light')).toBe(true);
    expect(storage.get('theme.current')).toBe('light');
  });
});
