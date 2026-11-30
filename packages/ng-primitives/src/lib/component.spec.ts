import { createMgnpComponent } from './component';

import { TestBed } from '@angular/core/testing';

type DemoCva = { variant: 'default' | 'primary'; size: 'sm' | 'md' };

const [demoVariants, provideDemoConfig, injectDemoConfig] = createMgnpComponent<DemoCva>('demo', {
  variant: 'default',
  size: 'md',
});

describe('createMgnpComponent', () => {
  it('builds the base and variant classes', () => {
    expect(demoVariants({ variant: 'primary', size: 'sm' })).toBe(
      'mgnp-demo group/mgnp-demo mgnp-demo-variant-primary mgnp-demo-size-sm'
    );
  });

  it('skips empty variants and appends extra classes', () => {
    expect(demoVariants({ variant: undefined, class: 'extra' })).toBe(
      'mgnp-demo group/mgnp-demo extra'
    );
  });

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
