import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerDateButtonState,
  NgpDatePickerDateButton,
  provideDatePickerDateButtonState,
} from 'ng-primitives/date-picker';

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
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerDateButtonConfig();
  public readonly state = injectDatePickerDateButtonState();

  public constructor() {
    classes(() =>
      mgnpDatePickerDateButtonVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
