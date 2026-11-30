import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectInputOtpState, NgpInputOtp, provideInputOtpState } from 'ng-primitives/input-otp';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgnpInputOtpCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};

export const [mgnpInputOtpVariants, provideMgnpInputOtpConfig, injectMgnpInputOtpConfig] =
  createMgnpComponent<MgnpInputOtpCva>('input-otp', { variant: 'default', size: 'md' });

@Directive({
  selector: '[mgnpInputOtp]',
  providers: [provideInputOtpState(), provideValueAccessor(MgnpInputOtp)],
  host: {
    '(focusout)': 'onTouched?.()',
  },
  hostDirectives: [
    {
      directive: NgpInputOtp,
      inputs: [
        'ngpInputOtpValue:mgnpInputOtpValue',
        'ngpInputOtpPattern:mgnpInputOtpPattern',
        'ngpInputOtpInputMode:mgnpInputOtpInputMode',
        'ngpInputOtpPasteTransformer:mgnpInputOtpPasteTransformer',
        'ngpInputOtpDisabled:mgnpInputOtpDisabled',
        'ngpInputOtpPlaceholder:mgnpInputOtpPlaceholder',
      ],
      outputs: [
        'ngpInputOtpValueChange:mgnpInputOtpValueChange',
        'ngpInputOtpComplete:mgnpInputOtpComplete',
      ],
    },
  ],
  exportAs: 'mgnpInputOtp',
})
export class MgnpInputOtp implements ControlValueAccessor {
  readonly config = injectMgnpInputOtpConfig();
  readonly state = injectInputOtpState();

  readonly variant = input<MgnpInputOtpCva['variant']>(this.config.variant);
  readonly size = input<MgnpInputOtpCva['size']>(this.config.size);

  protected onChange?: ChangeFn<string>;
  protected onTouched?: TouchedFn;

  constructor() {
    classes(() => mgnpInputOtpVariants({ variant: this.variant(), size: this.size() }));

    this.state()
      .valueChange.pipe(takeUntilDestroyed())
      .subscribe((value) => {
        this.onChange?.(value);
      });

    this.state()
      .complete.pipe(takeUntilDestroyed())
      .subscribe(() => {
        this.onTouched?.();
      });
  }

  writeValue(value: string | null | undefined): void {
    this.state().updateValue(value ?? '');
  }

  registerOnChange(fn: ChangeFn<string>): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: TouchedFn): void {
    this.onTouched = fn;
  }
}
