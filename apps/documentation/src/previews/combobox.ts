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

import { Component } from '@angular/core';

@Component({
  imports: [MgCombobox, MgComboboxButton, MgComboboxDropdown, MgComboboxOption, MgComboboxPortal, NgIcon],
  template: `
    <div class="flex flex-col gap-y-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgCombobox #combobox="mgCombobox" [variant]="variant">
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
      }
    </div>
  `,
  providers: [provideIcons({ heroChevronDown })],
})
export default class Combobox {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgComboboxConfig['variant'][];
  readonly options = ['option 1', 'option 2', 'option 3'];
}
