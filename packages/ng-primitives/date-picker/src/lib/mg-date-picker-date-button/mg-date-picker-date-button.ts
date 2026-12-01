import { MgDatePicker } from '../mg-date-picker/mg-date-picker';
import { MgDateRangePicker } from '../mg-date-range-picker/mg-date-range-picker';

import { datePickerDateButton } from '@mgremy/styles';
import {
  injectDatePickerDateButtonState,
  NgpDatePickerDateButton,
  provideDatePickerDateButtonState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDatePickerDateButton]',
  providers: [provideDatePickerDateButtonState()],
  host: {
    'data-mg-slot': 'date-picker-date-button',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDatePickerDateButton],
  exportAs: 'mgDatePickerDateButton',
})
export class MgDatePickerDateButton {
  private readonly _datePicker =
    inject(MgDatePicker, { optional: true }) ?? inject(MgDateRangePicker, { optional: true });
  readonly state = injectDatePickerDateButtonState();

  readonly variant = computed(() => this._datePicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    datePickerDateButton({
      variant: this.variant(),
    })
  );
}
