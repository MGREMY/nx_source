import { NgpComboboxPortal } from 'ng-primitives/combobox';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpComboboxPortal]',
  hostDirectives: [
    {
      directive: NgpComboboxPortal,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpComboboxPortal',
})
export class MgnpComboboxPortal {}
