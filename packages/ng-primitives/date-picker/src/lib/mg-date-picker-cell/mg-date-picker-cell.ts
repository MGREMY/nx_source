import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';
import { MgDatePicker } from './../mg-date-picker/mg-date-picker';

import { datePickerCell } from '@mgremy/styles';
import {
  injectDatePickerCellState,
  NgpDatePickerCell,
  provideDatePickerCellState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerCell]',
  providers: [provideDatePickerCellState()],
  host: {
    'data-mg-slot': 'date-picker-cell',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDatePickerCell],
  exportAs: 'mgDatePickerCell',
})
export class MgDatePickerCell {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerCellState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerCell({
      variant: this.variant(),
    })
  );
}
