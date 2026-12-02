import { MgInputOtp, MgInputOtpConfig, MgInputOtpInput, MgInputOtpSlot } from '@mgremy/ng-primitives/input-otp';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgInputOtp';

@Component({
  imports: [MgInputOtp, MgInputOtpInput, MgInputOtpSlot],
  template: `
    <div mgInputOtp [variant]="variant()">
      <input mgInputOtpInput />

      @for (_ of slots; track $index) {
        <div mgInputOtpSlot></div>
      }
    </div>
  `,
})
export default class InputOtp {
  readonly variant = input<MgInputOtpConfig['variant']>('default');
  readonly slots = Array.from({ length: 6 }, (_, i) => i);
}
