import { MgnpInputOtp, MgnpInputOtpCva } from '../mgnp-input-otp/mgnp-input-otp';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpInputOtpSlot } from 'ng-primitives/input-otp';

import { Directive, inject } from '@angular/core';

export type MgnpInputOtpSlotCva = MgnpInputOtpCva;

export const [
  mgnpInputOtpSlotVariants,
  provideMgnpInputOtpSlotConfig,
  injectMgnpInputOtpSlotConfig,
] = createMgnpComponent<MgnpInputOtpSlotCva>('input-otp-slot', { variant: 'default', size: 'md' });

@Directive({
  selector: '[mgnpInputOtpSlot]',
  providers: [],
  hostDirectives: [
    {
      directive: NgpInputOtpSlot,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpInputOtpSlot',
})
export class MgnpInputOtpSlot {
  private readonly _inputOtp = inject(MgnpInputOtp);

  readonly config = injectMgnpInputOtpSlotConfig();

  readonly variant = this._inputOtp.variant;
  readonly size = this._inputOtp.size;

  constructor() {
    classes(() => mgnpInputOtpSlotVariants({ variant: this.variant(), size: this.size() }));
  }
}
