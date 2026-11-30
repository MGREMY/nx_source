import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerPreviousMonthState,
  NgpDatePickerPreviousMonth,
  provideDatePickerPreviousMonthState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

export type MgnpDatePickerPreviousMonthCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerPreviousMonthVariants,
  provideMgnpDatePickerPreviousMonthConfig,
  injectMgnpDatePickerPreviousMonthConfig,
] = createMgnpComponent<MgnpDatePickerPreviousMonthCva>('mgnp-date-picker-previous-month', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpDatePickerPreviousMonth]',
  providers: [provideDatePickerPreviousMonthState()],
  hostDirectives: [
    {
      directive: NgpDatePickerPreviousMonth,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerPreviousMonth',
})
export class MgnpDatePickerPreviousMonth {
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerPreviousMonthConfig();
  readonly state = injectDatePickerPreviousMonthState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerPreviousMonthVariants({
        variant: this.variant(),
      })
    );
  }
}
