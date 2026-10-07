import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerLabelState,
  NgpDatePickerLabel,
  provideDatePickerLabelState,
} from 'ng-primitives/date-picker';

export type MgnpDatePickerLabelCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerLabelVariants,
  provideMgnpDatePickerLabelConfig,
  injectMgnpDatePickerLabelConfig,
] = createMgnpComponent<MgnpDatePickerLabelCva>('date-picker-label', { variant: 'default' });

@Directive({
  selector: '[mgnpDatePickerLabel]',
  providers: [provideDatePickerLabelState()],
  hostDirectives: [
    {
      directive: NgpDatePickerLabel,
      inputs: ['aria-live:aria-live'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerLabel',
})
export class MgnpDatePickerLabel {
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerLabelConfig();
  public readonly state = injectDatePickerLabelState();

  public constructor() {
    classes(() =>
      mgnpDatePickerLabelVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
