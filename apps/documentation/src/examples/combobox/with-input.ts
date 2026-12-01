import {
  MgCombobox,
  MgComboboxButton,
  MgComboboxDropdown,
  MgComboboxInput,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDown } from '@ng-icons/heroicons/outline';

import { Component, signal } from '@angular/core';

@Component({
  imports: [
    MgCombobox,
    MgComboboxDropdown,
    MgComboboxButton,
    MgComboboxInput,
    MgComboboxOption,
    MgComboboxPortal,
    NgIcon,
  ],
  template: `
    <div mgCombobox [(mgComboboxValue)]="selectedOption">
      <input mgComboboxInput [value]="selectedOption()" />
      <button mgComboboxButton>
        <ng-icon name="heroChevronDown" />
      </button>
      <div *mgComboboxPortal mgComboboxDropdown>
        @for (option of _options; track option) {
          <div mgComboboxOption [mgComboboxOptionValue]="option">
            {{ option }}
          </div>
        }
      </div>
    </div>
  `,
  providers: [provideIcons({ heroChevronDown })],
})
export default class WithoutInputExample {
  readonly _options = ['option 1', 'option 2', 'option 3'];
  readonly selectedOption = signal<string>('');
}
