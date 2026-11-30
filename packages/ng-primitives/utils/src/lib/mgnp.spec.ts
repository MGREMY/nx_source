import { classes, mgnp } from './mgnp';

import { ChangeDetectionStrategy, Component, Directive, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Directive({ selector: '[mgnpTestFirst]' })
class TestFirst {
  readonly value = input('a');

  constructor() {
    classes(() => `first-${this.value()} p-2`);
  }
}

@Directive({ selector: '[mgnpTestSecond]' })
class TestSecond {
  constructor() {
    classes(() => 'p-4');
  }
}

@Component({
  imports: [TestFirst, TestSecond],
  template: `
    @if (shown()) {
      <div
        class="base"
        mgnpTestFirst
        mgnpTestSecond
        [value]="value()"></div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {
  readonly shown = signal(true);
  readonly value = signal('a');
}

async function render() {
  const fixture = TestBed.createComponent(TestHost);
  await fixture.whenStable();

  return {
    fixture,
    element: () => fixture.nativeElement.querySelector('div') as HTMLElement | null,
  };
}

describe('mgnp', () => {
  it('merges conflicting tailwind classes, the last one winning', () => {
    const hidden = false;

    expect(mgnp('p-2', ['text-sm', hidden && 'hidden'], 'p-4')).toBe('text-sm p-4');
  });
});

describe('classes', () => {
  it('applies the classes of every directive, keeping the host classes', async () => {
    const { element } = await render();

    expect(element()?.className.split(' ').sort()).toEqual(['base', 'first-a', 'p-4']);
  });

  it('updates the classes when a signal changes', async () => {
    const { fixture, element } = await render();

    fixture.componentInstance.value.set('b');
    await fixture.whenStable();

    expect(element()?.classList.contains('first-b')).toBe(true);
    expect(element()?.classList.contains('first-a')).toBe(false);
  });
});
