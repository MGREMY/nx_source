import { MgInputOtp } from '../mg-input-otp/mg-input-otp';

import { inputOtpInput } from '@mgremy/styles';
import { NgpInputOtpInput } from 'ng-primitives/input-otp';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgInputOtpInput]',
  providers: [],
  host: {
    'data-mg-slot': 'input-otp-input',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpInputOtpInput],
  exportAs: 'mgInputOtpInput',
})
export class MgInputOtpInput {
  private readonly _inputOtp = inject(MgInputOtp);

  /** Variant of the inputOtp: the part follows it */
  readonly variant = this._inputOtp.variant;
  readonly size = this._inputOtp.size;

  protected readonly classes = computed(() =>
    inputOtpInput({ variant: this.variant(), size: this.size() })
  );
}
