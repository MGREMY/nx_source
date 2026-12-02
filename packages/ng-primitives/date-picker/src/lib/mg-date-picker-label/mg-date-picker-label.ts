import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerLabel } from '@mgremy/styles';
import {
  injectDatePickerLabelState,
  NgpDatePickerLabel,
  provideDatePickerLabelState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerLabel]',
  providers: [provideDatePickerLabelState()],
  host: {
    'data-mg-slot': 'date-picker-label',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpDatePickerLabel,
      inputs: ['aria-live:aria-live'],
    },
  ],
  exportAs: 'mgDatePickerLabel',
})
export class MgDatePickerLabel {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerLabelState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerLabel({
      variant: this.variant(),
    })
  );
}
