import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectNumberFieldState,
  NgpNumberField,
  provideNumberFieldState,
} from 'ng-primitives/number-field';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgnpNumberFieldCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpNumberFieldVariants, provideMgnpNumberFieldConfig, injectMgnpNumberFieldConfig] =
  createMgnpComponent<MgnpNumberFieldCva>('number-field', { variant: 'default' });

@Directive({
  selector: '[mgnpNumberField]',
  providers: [provideNumberFieldState(), provideValueAccessor(MgnpNumberField)],
  host: {
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpNumberField,
      inputs: [
        'ngpNumberFieldValue:mgnpNumberFieldValue',
        'ngpNumberFieldMin:mgnpNumberFieldMin',
        'ngpNumberFieldMax:mgnpNumberFieldMax',
        'ngpNumberFieldStep:mgnpNumberFieldStep',
        'ngpNumberFieldLargeStep:mgnpNumberFieldLargeStep',
        'ngpNumberFieldDisabled:mgnpNumberFieldDisabled',
        'ngpNumberFieldReadonly:mgnpNumberFieldReadonly',
      ],
      outputs: ['ngpNumberFieldValueChange:mgnpNumberFieldValueChange'],
    },
  ],
  exportAs: 'mgnpNumberField',
})
export class MgnpNumberField implements ControlValueAccessor {
  readonly config = injectMgnpNumberFieldConfig();
  readonly state = injectNumberFieldState();

  readonly variant = input<MgnpNumberFieldCva['variant']>(this.config.variant);

  protected onChangeFn?: ChangeFn<number | null>;
  protected onTouchedFn?: TouchedFn;

  constructor() {
    classes(() => mgnpNumberFieldVariants({ variant: this.variant() }));

    this.state()
      .valueChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangeFn?.(value));
  }

  writeValue(value: number | null): void {
    this.state().setValue(value);
  }

  registerOnChange(fn: ChangeFn<number | null>): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: TouchedFn): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.state().setDisabled(isDisabled);
  }
}
