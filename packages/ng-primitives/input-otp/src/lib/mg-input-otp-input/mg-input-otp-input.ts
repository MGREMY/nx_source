import { MgnpInputOtp, MgnpInputOtpCva } from '../mgnp-input-otp/mgnp-input-otp';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpInputOtpInput } from 'ng-primitives/input-otp';

import { Directive, inject } from '@angular/core';

export type MgnpInputOtpInputCva = MgnpInputOtpCva;

export const [
  mgnpInputOtpInputVariants,
  provideMgnpInputOtpInputConfig,
  injectMgnpInputOtpInputConfig,
] = createMgnpComponent<MgnpInputOtpInputCva>('input-otp-input', {
  variant: 'default',
  size: 'md',
});

@Directive({
  selector: '[mgnpInputOtpInput]',
  providers: [],
  hostDirectives: [
    {
      directive: NgpInputOtpInput,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpInputOtpInput',
})
export class MgnpInputOtpInput {
  private readonly _inputOtp = inject(MgnpInputOtp);

  readonly config = injectMgnpInputOtpInputConfig();

  readonly variant = this._inputOtp.variant;
  readonly size = this._inputOtp.size;

  constructor() {
    classes(() => mgnpInputOtpInputVariants({ variant: this.variant(), size: this.size() }));
  }
}
