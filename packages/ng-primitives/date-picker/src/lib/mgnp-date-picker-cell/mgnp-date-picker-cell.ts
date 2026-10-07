import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { MgnpDatePicker, MgnpDatePickerCva } from './../mgnp-date-picker/mgnp-date-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerCellState,
  NgpDatePickerCell,
  provideDatePickerCellState,
} from 'ng-primitives/date-picker';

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
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerCellConfig();
  public readonly state = injectDatePickerCellState();

  public constructor() {
    classes(() =>
      mgnpDatePickerCelllVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
