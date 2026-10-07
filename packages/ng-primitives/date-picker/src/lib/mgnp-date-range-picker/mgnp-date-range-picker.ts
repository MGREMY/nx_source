import { MgnpDatePickerCva } from '../mgnp-date-picker/mgnp-date-picker';
import { MgnpDateRange } from '../mgnp-date-range';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';
import {
  injectDateRangePickerState,
  NgpDateRangePicker,
  provideDateRangePickerState,
} from 'ng-primitives/date-picker';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

export type MgnpDateRangePickerCva = MgnpDatePickerCva;

export const [
  mgnpDateRangePickerVariants,
  provideMgnpDateRangePickerConfig,
  injectMgnpDateRangePickerConfig,
] = createMgnpComponent<MgnpDateRangePickerCva>('date-range-picker', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpDateRangePicker]',
  providers: [provideDateRangePickerState(), provideValueAccessor(MgnpDateRangePicker)],
  host: {
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpDateRangePicker,
      inputs: [
        'ngpDateRangePickerMin:mgnpDateRangePickerMin',
        'ngpDateRangePickerMax:mgnpDateRangePickerMax',
        'ngpDateRangePickerDisabled:mgnpDateRangePickerDisabled',
        'ngpDateRangePickerDateDisabled:mgnpDateRangePickerDateDisabled',
        'ngpDateRangePickerFirstDayOfWeek:mgnpDateRangePickerFirstDayOfWeek',
        'ngpDateRangePickerStartDate:mgnpDateRangePickerStartDate',
        'ngpDateRangePickerDefaultStartDate:mgnpDateRangePickerDefaultStartDate',
        'ngpDateRangePickerEndDate:mgnpDateRangePickerEndDate',
        'ngpDateRangePickerDefaultEndDate:mgnpDateRangePickerDefaultEndDate',
        'ngpDateRangePickerFocusedDate:mgnpDateRangePickerFocusedDate',
        'ngpDateRangePickerDefaultFocusedDate:mgnpDateRangePickerDefaultFocusedDate',
      ],
      outputs: [
        'ngpDateRangePickerStartDateChange:mgnpDateRangePickerStartDateChange',
        'ngpDateRangePickerEndDateChange:mgnpDateRangePickerEndDateChange',
        'ngpDateRangePickerFocusedDateChange:mgnpDateRangePickerFocusedDateChange',
      ],
    },
  ],
  exportAs: 'mgnpDateRangePicker',
})
export class MgnpDateRangePicker<T = Date> implements ControlValueAccessor {
  public readonly config = injectMgnpDateRangePickerConfig();
  public readonly state = injectDateRangePickerState<T>();

  readonly variant = input<MgnpDateRangePickerCva['variant']>(this.config.variant);

  protected onChangeFn?: ChangeFn<MgnpDateRange<T>>;
  protected onTouchedFn?: TouchedFn;

  public constructor() {
    classes(() => mgnpDateRangePickerVariants({ variant: this.variant() }));

    this.state()
      .startDateChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangeFn?.({ start: value, end: this.state().endDate() }));

    this.state()
      .endDateChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangeFn?.({ start: this.state().startDate(), end: value }));
  }

  public writeValue(value: MgnpDateRange<T>): void {
    this.state().setStart(value.start);
    this.state().setEnd(value.end);
  }

  public registerOnChange(fn: ChangeFn<MgnpDateRange<T>>): void {
    this.onChangeFn = fn;
  }

  public registerOnTouched(fn: TouchedFn): void {
    this.onTouchedFn = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.state().setDisabled(isDisabled);
  }
}
