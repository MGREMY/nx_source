import { MgSwitch, MgSwitchConfig, MgSwitchThumb } from '@mgremy/ng-primitives/switch';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgSwitch';

@Component({
  imports: [MgSwitch, MgSwitchThumb],
  template: `
    <button mgSwitch [variant]="variant()" [mgSwitchDisabled]="mgSwitchDisabled()">
      <span mgSwitchThumb></span>
    </button>
  `,
})
export default class Switch {
  readonly variant = input<MgSwitchConfig['variant']>('default');
  readonly mgSwitchDisabled = input(false);
}
