import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerDateButtonState,
  NgpDatePickerDateButton,
  provideDatePickerDateButtonState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

export type MgnpDatePickerDateButtonCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerDateButtonVariants,
  provideMgnpDatePickerDateButtonConfig,
  injectMgnpDatePickerDateButtonConfig,
] = createMgnpComponent<MgnpDatePickerDateButtonCva>('date-picker-date-button', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpDatePickerDateButton]',
  providers: [provideDatePickerDateButtonState()],
  hostDirectives: [
    {
      directive: NgpDatePickerDateButton,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerDateButton',
})
export class MgnpDatePickerDateButton {
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerDateButtonConfig();
  readonly state = injectDatePickerDateButtonState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerDateButtonVariants({
        variant: this.variant(),
      })
    );
  }
}
