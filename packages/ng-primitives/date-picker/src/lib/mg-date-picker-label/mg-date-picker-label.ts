import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerLabelState,
  NgpDatePickerLabel,
  provideDatePickerLabelState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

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
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerLabelConfig();
  readonly state = injectDatePickerLabelState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerLabelVariants({
        variant: this.variant(),
      })
    );
  }
}
