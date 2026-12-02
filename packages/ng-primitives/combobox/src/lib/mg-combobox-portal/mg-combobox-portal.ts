import { NgpComboboxPortal } from 'ng-primitives/combobox';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgComboboxPortal]',
  hostDirectives: [NgpComboboxPortal],
  exportAs: 'mgComboboxPortal',
})
export class MgComboboxPortal {}
