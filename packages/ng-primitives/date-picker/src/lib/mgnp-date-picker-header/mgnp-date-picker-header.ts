import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';

export type MgnpDatePickerHeaderCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerHeaderVariants,
  provideMgnpDatePickerHeaderConfig,
  injectMgnpDatePickerHeaderConfig,
] = createMgnpComponent<MgnpDatePickerHeaderCva>('date-picker-header', { variant: 'default' });

@Directive({
  selector: '[mgnpDatePickerHeader]',
  providers: [],
  hostDirectives: [],
  exportAs: 'mgnpDatePickerHeader',
})
export class MgnpDatePickerHeader {
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerHeaderConfig();

  public constructor() {
    classes(() =>
      mgnpDatePickerHeaderVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
