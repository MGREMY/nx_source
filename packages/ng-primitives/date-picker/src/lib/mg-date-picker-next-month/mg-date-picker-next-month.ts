import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerNextMonth } from '@mgremy/styles';
import {
  injectDatePickerNextMonthState,
  NgpDatePickerNextMonth,
  provideDatePickerNextMonthState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerNextMonth]',
  providers: [provideDatePickerNextMonthState()],
  host: {
    'data-mg-slot': 'date-picker-next-month',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDatePickerNextMonth],
  exportAs: 'mgDatePickerNextMonth',
})
export class MgDatePickerNextMonth {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerNextMonthState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerNextMonth({
      variant: this.variant(),
    })
  );
}
