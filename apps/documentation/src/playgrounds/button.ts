import { MgButton, MgButtonConfig } from '@mgremy/ng-primitives/button';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgButton';

@Component({
  imports: [MgButton],
  template: `<button mgButton [variant]="variant()" [size]="size()" [disabled]="disabled()">Button</button>`,
})
export default class Button {
  readonly variant = input<MgButtonConfig['variant']>('default');
  readonly size = input<MgButtonConfig['size']>('md');
  readonly disabled = input<boolean | 'soft'>(false);
}
