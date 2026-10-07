import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerNextMonthState,
  NgpDatePickerNextMonth,
  provideDatePickerNextMonthState,
} from 'ng-primitives/date-picker';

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
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerNextMonthConfig();
  public readonly state = injectDatePickerNextMonthState();

  public constructor() {
    classes(() =>
      mgnpDatePickerNextMonthVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
