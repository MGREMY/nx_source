import { MgCombobox } from '../mg-combobox/mg-combobox';

import { comboboxButton } from '@mgremy/styles';
import { NgpComboboxButton } from 'ng-primitives/combobox';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgComboboxButton]',
  providers: [],
  host: {
    'data-mg-slot': 'combobox-button',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpComboboxButton],
  exportAs: 'mgComboboxButton',
})
export class MgComboboxButton {
  private readonly _combobox = inject(MgCombobox);

  /** Variant of the combobox: the part follows it */
  readonly variant = this._combobox.variant;

  protected readonly classes = computed(() => comboboxButton({ variant: this.variant() }));
}
