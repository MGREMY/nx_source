import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';
import {
  injectDatePickerState,
  NgpDatePicker,
  provideDatePickerState,
} from 'ng-primitives/date-picker';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

export type MgnpDatePickerCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpDatePickerVariants, provideMgnpDatePickerConfig, injectMgnpDatePickerConfig] =
  createMgnpComponent<MgnpDatePickerCva>('date-picker', {
    variant: 'default',
  });

@Directive({
  selector: '[mgnpDatePicker]',
  providers: [provideDatePickerState(), provideValueAccessor(MgnpDatePicker)],
  host: {
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpDatePicker,
      inputs: [
        'ngpDatePickerMin:mgnpDatePickerMin',
        'ngpDatePickerMax:mgnpDatePickerMax',
        'ngpDatePickerDisabled:mgnpDatePickerDisabled',
        'ngpDatePickerDateDisabled:mgnpDatePickerDateDisabled',
        'ngpDatePickerFirstDayOfWeek:mgnpDatePickerFirstDayOfWeek',
        'ngpDatePickerDate:mgnpDatePickerDate',
        'ngpDatePickerDefaultDate:mgnpDatePickerDefaultDate',
        'ngpDatePickerFocusedDate:mgnpDatePickerFocusedDate',
        'ngpDatePickerDefaultFocusedDate:mgnpDatePickerDefaultFocusedDate',
      ],
      outputs: [
        'ngpDatePickerDateChange:mgnpDatePickerDateChange',
        'ngpDatePickerFocusedDateChange:mgnpDatePickerFocusedDateChange',
      ],
    },
  ],
  exportAs: 'mgnpDatePicker',
})
export class MgnpDatePicker<T = Date> implements ControlValueAccessor {
  public readonly config = injectMgnpDatePickerConfig();
  public readonly state = injectDatePickerState<T>();

  public readonly variant = input<MgnpDatePickerCva['variant']>(this.config.variant);

  protected onChangedFn?: ChangeFn<T | undefined>;
  protected onTouchedFn?: TouchedFn;

  public constructor() {
    classes(() => mgnpDatePickerVariants({ variant: this.variant() }));

    this.state()
      .dateChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangedFn?.(value));
  }

  public writeValue(value: T): void {
    this.state().select(value, false, { emit: false });
  }

  public registerOnChange(fn: ChangeFn<T | undefined>): void {
    this.onChangedFn = fn;
  }

  public registerOnTouched(fn: TouchedFn): void {
    this.onTouchedFn = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.state().setDisabled(isDisabled);
  }
}
