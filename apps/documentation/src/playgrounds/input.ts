import { MgInput, MgInputConfig } from '@mgremy/ng-primitives/input';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgInput';

@Component({
  imports: [MgInput],
  template: `<input mgInput placeholder="Enter your name" [variant]="variant()" [disabled]="disabled()" />`,
})
export default class Input {
  readonly variant = input<MgInputConfig['variant']>('default');
  readonly disabled = input(false);
}
