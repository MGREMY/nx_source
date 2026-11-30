import { MgButton, provideMgButtonConfig } from './mg-button';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  imports: [MgButton],
  template: `<button
    mgButton
    class="app-class"
    [class.app-bound]="bound()"
    [variant]="variant()">
    Button
  </button>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {
  readonly variant = signal<'default' | 'primary'>('default');
  readonly bound = signal(true);
}

@Component({
  imports: [MgButton],
  template: `<button mgButton>Button</button>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestDefaultHost {}

describe('MgButton', () => {
  it('applies the recipe of its variant and size', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');

    expect(button.getAttribute('data-mg-slot')).toBe('button');
    expect(button.classList).toContain('mg:group/button');
    expect(button.classList).toContain('mg:bg-stone-50');
    expect(button.classList).toContain('mg:text-base');

    fixture.componentInstance.variant.set('primary');
    await fixture.whenStable();

    expect(button.classList).toContain('mg:bg-sky-300');
    expect(button.classList).not.toContain('mg:bg-stone-50');
  });

  it('keeps the classes set by the application', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');

    fixture.componentInstance.variant.set('primary');
    await fixture.whenStable();

    expect(button.classList).toContain('app-class');
    expect(button.classList).toContain('app-bound');
    expect(button.classList).toContain('mg:bg-sky-300');

    fixture.componentInstance.bound.set(false);
    await fixture.whenStable();

    expect(button.classList).not.toContain('app-bound');
    expect(button.classList).toContain('mg:bg-sky-300');
  });

  it('uses the provided config as default', async () => {
    TestBed.configureTestingModule({
      providers: [provideMgButtonConfig({ variant: 'ghost', size: 'sm' })],
    });
    const fixture = TestBed.createComponent(TestDefaultHost);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');

    expect(button.classList).toContain('mg:data-hover:bg-stone-100');
    expect(button.classList).not.toContain('mg:bg-stone-50');
    expect(button.classList).toContain('mg:text-sm');
  });
});
