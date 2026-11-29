import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { MgnpDatePicker, MgnpDatePickerCva } from './../mgnp-date-picker/mgnp-date-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerCellState,
  NgpDatePickerCell,
  provideDatePickerCellState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

export type MgnpDatePickerCellCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerCelllVariants,
  provideMgnpDatePickerCellConfig,
  injectMgnpDatePickerCellConfig,
] = createMgnpComponent<MgnpDatePickerCellCva>('date-picker-cell', { variant: 'default' });

@Directive({
  selector: '[mgnpDatePickerCell]',
  providers: [provideDatePickerCellState()],
  hostDirectives: [
    {
      directive: NgpDatePickerCell,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerCell',
})
export class MgnpDatePickerCell {
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerCellConfig();
  readonly state = injectDatePickerCellState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerCelllVariants({
        variant: this.variant(),
      })
    );
  }
}
