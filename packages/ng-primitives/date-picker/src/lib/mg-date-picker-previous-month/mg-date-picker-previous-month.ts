import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerPreviousMonth } from '@mgremy/styles';
import {
  injectDatePickerPreviousMonthState,
  NgpDatePickerPreviousMonth,
  provideDatePickerPreviousMonthState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerPreviousMonth]',
  providers: [provideDatePickerPreviousMonthState()],
  host: {
    'data-mg-slot': 'date-picker-previous-month',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDatePickerPreviousMonth],
  exportAs: 'mgDatePickerPreviousMonth',
})
export class MgDatePickerPreviousMonth {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerPreviousMonthState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerPreviousMonth({
      variant: this.variant(),
    })
  );
}
