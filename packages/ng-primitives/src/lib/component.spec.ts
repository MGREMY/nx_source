import { createMgConfig } from './component';

import { TestBed } from '@angular/core/testing';

const [provideDemoConfig, injectDemoConfig] = createMgConfig('demo', {
  variant: 'default' as 'default' | 'primary',
  size: 'md' as 'sm' | 'md',
});

describe('createMgConfig', () => {
  it('injects the default config when none is provided', () => {
    expect(TestBed.runInInjectionContext(() => injectDemoConfig())).toEqual({
      variant: 'default',
      size: 'md',
    });
  });

  it('merges a provided config with the defaults', () => {
    TestBed.configureTestingModule({ providers: [provideDemoConfig({ variant: 'primary' })] });

    expect(TestBed.runInInjectionContext(() => injectDemoConfig())).toEqual({
      variant: 'primary',
      size: 'md',
    });
  });
});
