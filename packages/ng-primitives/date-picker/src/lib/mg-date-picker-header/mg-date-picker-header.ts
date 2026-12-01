import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerHeader } from '@mgremy/styles';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerHeader]',
  providers: [],
  host: {
    'data-mg-slot': 'date-picker-header',
    '[class]': 'classes()',
  },
  hostDirectives: [],
  exportAs: 'mgDatePickerHeader',
})
export class MgDatePickerHeader {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerHeader({
      variant: this.variant(),
    })
  );
}
