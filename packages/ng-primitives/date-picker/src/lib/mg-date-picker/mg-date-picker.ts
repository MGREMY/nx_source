import { createMgConfig } from '@mgremy/ng-primitives';
import { datePicker, type DatePickerVariant } from '@mgremy/styles';
import {
  injectDatePickerState,
  NgpDatePicker,
  provideDatePickerState,
} from 'ng-primitives/date-picker';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { computed, Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgDatePickerConfig = {
  variant: DatePickerVariant;
};

export const [provideMgDatePickerConfig, injectMgDatePickerConfig] =
  createMgConfig<MgDatePickerConfig>('date-picker', {
    variant: 'default',
  });

@Directive({
  selector: '[mgDatePicker]',
  providers: [provideDatePickerState(), provideValueAccessor(MgDatePicker)],
  host: {
    'data-mg-slot': 'date-picker',
    '[class]': 'classes()',
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpDatePicker,
      inputs: [
        'ngpDatePickerMin:mgDatePickerMin',
        'ngpDatePickerMax:mgDatePickerMax',
        'ngpDatePickerDisabled:mgDatePickerDisabled',
        'ngpDatePickerDateDisabled:mgDatePickerDateDisabled',
        'ngpDatePickerFirstDayOfWeek:mgDatePickerFirstDayOfWeek',
        'ngpDatePickerDate:mgDatePickerDate',
        'ngpDatePickerDefaultDate:mgDatePickerDefaultDate',
        'ngpDatePickerFocusedDate:mgDatePickerFocusedDate',
        'ngpDatePickerDefaultFocusedDate:mgDatePickerDefaultFocusedDate',
      ],
      outputs: [
        'ngpDatePickerDateChange:mgDatePickerDateChange',
        'ngpDatePickerFocusedDateChange:mgDatePickerFocusedDateChange',
      ],
    },
  ],
  exportAs: 'mgDatePicker',
})
export class MgDatePicker<T = Date> implements ControlValueAccessor {
  readonly config = injectMgDatePickerConfig();
  readonly state = injectDatePickerState<T>();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<DatePickerVariant>(this.config.variant);

  protected readonly classes = computed(() => datePicker({ variant: this.variant() }));

  protected onChangedFn?: ChangeFn<T | undefined>;
  protected onTouchedFn?: TouchedFn;

  constructor() {
    this.state()
      .dateChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangedFn?.(value));
  }

  writeValue(value: T): void {
    this.state().select(value, false, { emit: false });
  }

  registerOnChange(fn: ChangeFn<T | undefined>): void {
    this.onChangedFn = fn;
  }

  registerOnTouched(fn: TouchedFn): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.state().setDisabled(isDisabled);
  }
}
