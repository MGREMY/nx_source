import {
  MgCombobox,
  MgComboboxButton,
  MgComboboxConfig,
  MgComboboxDropdown,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDown } from '@ng-icons/heroicons/outline';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgCombobox';

@Component({
  imports: [MgCombobox, MgComboboxButton, MgComboboxDropdown, MgComboboxOption, MgComboboxPortal, NgIcon],
  template: `
    <div mgCombobox #combobox="mgCombobox" [variant]="variant()">
      <button mgComboboxButton>
        <span>{{ combobox.state().value() || 'Select an option' }}</span>
        <ng-icon name="heroChevronDown" />
      </button>
      <div *mgComboboxPortal mgComboboxDropdown>
        @for (option of options; track option) {
          <div mgComboboxOption [mgComboboxOptionValue]="option">
            {{ option }}
          </div>
        }
      </div>
    </div>
  `,
  providers: [provideIcons({ heroChevronDown })],
})
export default class Combobox {
  readonly variant = input<MgComboboxConfig['variant']>('default');
  readonly options = ['option 1', 'option 2', 'option 3'];
}
