import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerNextMonthState,
  NgpDatePickerNextMonth,
  provideDatePickerNextMonthState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

export type MgnpDatePickerNextMonthCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerNextMonthVariants,
  provideMgnpDatePickerNextMonthConfig,
  injectMgnpDatePickerNextMonthConfig,
] = createMgnpComponent<MgnpDatePickerNextMonthCva>('mgnp-date-picker-next-month', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpDatePickerNextMonth]',
  providers: [provideDatePickerNextMonthState()],
  hostDirectives: [
    {
      directive: NgpDatePickerNextMonth,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerNextMonth',
})
export class MgnpDatePickerNextMonth {
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerNextMonthConfig();
  readonly state = injectDatePickerNextMonthState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerNextMonthVariants({
        variant: this.variant(),
      })
    );
  }
}
