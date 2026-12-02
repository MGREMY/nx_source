import { createMgConfig } from '@mgremy/ng-primitives';
import { inputOtp, type InputOtpSize, type InputOtpVariant } from '@mgremy/styles';
import { injectInputOtpState, NgpInputOtp, provideInputOtpState } from 'ng-primitives/input-otp';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { computed, Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgInputOtpConfig = {
  variant: InputOtpVariant;
  size: InputOtpSize;
};

export const [provideMgInputOtpConfig, injectMgInputOtpConfig] = createMgConfig<MgInputOtpConfig>(
  'input-otp',
  { variant: 'default', size: 'md' }
);

@Directive({
  selector: '[mgInputOtp]',
  providers: [provideInputOtpState(), provideValueAccessor(MgInputOtp)],
  host: {
    'data-mg-slot': 'input-otp',
    '[class]': 'classes()',
    '(focusout)': 'onTouched?.()',
  },
  hostDirectives: [
    {
      directive: NgpInputOtp,
      inputs: [
        'ngpInputOtpValue:mgInputOtpValue',
        'ngpInputOtpPattern:mgInputOtpPattern',
        'ngpInputOtpInputMode:mgInputOtpInputMode',
        'ngpInputOtpPasteTransformer:mgInputOtpPasteTransformer',
        'ngpInputOtpDisabled:mgInputOtpDisabled',
        'ngpInputOtpPlaceholder:mgInputOtpPlaceholder',
      ],
      outputs: [
        'ngpInputOtpValueChange:mgInputOtpValueChange',
        'ngpInputOtpComplete:mgInputOtpComplete',
      ],
    },
  ],
  exportAs: 'mgInputOtp',
})
export class MgInputOtp implements ControlValueAccessor {
  readonly config = injectMgInputOtpConfig();
  readonly state = injectInputOtpState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<InputOtpVariant>(this.config.variant);
  /**
   * Size of the component and of its parts. Defaults to the `size` of the application config.
   * @default 'md'
   */
  readonly size = input<InputOtpSize>(this.config.size);

  protected readonly classes = computed(() =>
    inputOtp({ variant: this.variant(), size: this.size() })
  );

  protected onChange?: ChangeFn<string>;
  protected onTouched?: TouchedFn;

  constructor() {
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
