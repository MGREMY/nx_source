import { MgnpDatePicker, MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRangePicker } from '../mgnp-date-range-picker/mgnp-date-range-picker';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDatePickerGridState,
  NgpDatePickerGrid,
  provideDatePickerGridState,
} from 'ng-primitives/date-picker';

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
  protected readonly datePicker = inject(MgnpDatePicker, { optional: true });
  protected readonly dateRangePicker = inject(MgnpDateRangePicker, { optional: true });

  public readonly config = injectMgnpDatePickerGridConfig();
  public readonly state = injectDatePickerGridState();

  public constructor() {
    classes(() =>
      mgnpDatePickerGridVariants({
        variant:
          this.datePicker?.variant() ?? this.dateRangePicker?.variant() ?? this.config.variant,
      })
    );
  }
}
