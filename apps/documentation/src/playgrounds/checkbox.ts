import { MgCheckbox, MgCheckboxConfig } from '@mgremy/ng-primitives/checkbox';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgCheckbox';

@Component({
  imports: [MgCheckbox],
  template: `
    <span mgCheckbox [variant]="variant()" [size]="size()"></span>
    <span mgCheckbox mgCheckboxIndeterminate [variant]="variant()" [size]="size()"></span>
  `,
  host: { class: 'flex! items-center gap-4' },
})
export default class Checkbox {
  readonly variant = input<MgCheckboxConfig['variant']>('default');
  readonly size = input<MgCheckboxConfig['size']>('md');
}
