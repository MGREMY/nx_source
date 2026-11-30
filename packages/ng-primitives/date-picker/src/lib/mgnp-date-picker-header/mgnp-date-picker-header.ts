import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { computed, Directive, inject } from '@angular/core';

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
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerHeaderConfig();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerHeaderVariants({
        variant: this.variant(),
      })
    );
  }
}
