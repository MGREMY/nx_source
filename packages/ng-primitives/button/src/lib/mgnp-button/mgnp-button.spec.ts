import { MgnpButton, provideMgnpButtonConfig } from './mgnp-button';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  imports: [MgnpButton],
  template: `<button
    mgnpButton
    [variant]="variant()">
    Button
  </button>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {
  readonly variant = signal<'default' | 'primary'>('default');
}

@Component({
  imports: [MgnpButton],
  template: `<button mgnpButton>Button</button>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestDefaultHost {}

describe('MgnpButton', () => {
  it('applies the variant and size classes', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');

    expect(button.classList).toContain('mgnp-button');
    expect(button.classList).toContain('mgnp-button-variant-default');
    expect(button.classList).toContain('mgnp-button-size-md');

    fixture.componentInstance.variant.set('primary');
    await fixture.whenStable();

    expect(button.classList).toContain('mgnp-button-variant-primary');
    expect(button.classList).not.toContain('mgnp-button-variant-default');
  });

  it('uses the provided config as default', async () => {
    TestBed.configureTestingModule({
      providers: [provideMgnpButtonConfig({ variant: 'ghost', size: 'sm' })],
    });
    const fixture = TestBed.createComponent(TestDefaultHost);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');

    expect(button.classList).toContain('mgnp-button-variant-ghost');
    expect(button.classList).toContain('mgnp-button-size-sm');
  });
});
