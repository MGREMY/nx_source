import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDatePickerGridState,
  NgpDatePickerGrid,
  provideDatePickerGridState,
} from 'ng-primitives/date-picker';

import { computed, Directive, inject } from '@angular/core';

export type MgnpDatePickerGridCva = MgnpDatePickerCva;

export const [
  mgnpDatePickerGridVariants,
  provideMgnpDatePickerGridConfig,
  injectMgnpDatePickerGridConfig,
] = createMgnpComponent<MgnpDatePickerGridCva>('date-picker-grid', { variant: 'default' });

@Directive({
  selector: '[mgnpDatePickerGrid]',
  providers: [provideDatePickerGridState()],
  hostDirectives: [
    {
      directive: NgpDatePickerGrid,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerGrid',
})
export class MgnpDatePickerGrid {
  private readonly _datePicker =
    inject(MgnpDatePicker, { optional: true }) ?? inject(MgnpDateRangePicker, { optional: true });

  readonly config = injectMgnpDatePickerGridConfig();
  readonly state = injectDatePickerGridState();

  readonly variant = computed(() => this._datePicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpDatePickerGridVariants({
        variant: this.variant(),
      })
    );
  }
}
