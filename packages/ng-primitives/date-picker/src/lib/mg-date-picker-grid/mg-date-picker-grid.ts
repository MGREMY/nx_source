import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerGrid } from '@mgremy/styles';
import {
  injectDatePickerGridState,
  NgpDatePickerGrid,
  provideDatePickerGridState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerGrid]',
  providers: [provideDatePickerGridState()],
  host: {
    'data-mg-slot': 'date-picker-grid',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDatePickerGrid],
  exportAs: 'mgDatePickerGrid',
})
export class MgDatePickerGrid {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerGridState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerGrid({
      variant: this.variant(),
    })
  );
}
