import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerPreviousMonthState,
  NgpDatePickerPreviousMonth,
  provideDatePickerPreviousMonthState,
} from 'ng-primitives/date-picker';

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
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerPreviousMonthConfig();
  public readonly state = injectDatePickerPreviousMonthState();

  public constructor() {
    classes(() =>
      mgnpDatePickerPreviousMonthVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
