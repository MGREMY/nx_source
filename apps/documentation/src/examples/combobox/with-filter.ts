import {
  comboboxFilter,
  comboboxValue,
  MgCombobox,
  MgComboboxButton,
  MgComboboxDropdown,
  MgComboboxInput,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDown } from '@ng-icons/heroicons/outline';

import { Component } from '@angular/core';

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
    <div
      mgCombobox
      [(mgComboboxValue)]="comboboxValue.value"
      (mgComboboxValueChange)="comboboxFilter.onValueChange($event)"
      (mgComboboxOpenChange)="comboboxFilter.onOpenChange($event)">
      <input mgComboboxInput [value]="comboboxValue.input()" (input)="comboboxFilter.onFilterChange($event)" />
      <button mgComboboxButton>
        <ng-icon name="heroChevronDown" />
      </button>
      <div *mgComboboxPortal mgComboboxDropdown>
        @for (option of comboboxFilter.filteredOptions(); track option) {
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
  readonly comboboxValue = comboboxValue<string>();

  readonly comboboxFilter = comboboxFilter({
    options: ['option 1', 'option 2', 'option 3'],
    inputValue: this.comboboxValue.input,
    value: this.comboboxValue.value,
    filterMapper: (o, v) => o.toLowerCase().includes(v.toLowerCase()),
  });
}
