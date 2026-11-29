import { MgnpInputOtp, MgnpInputOtpCva, MgnpInputOtpInput, MgnpInputOtpSlot } from '@mgremy/ng-primitives/input-otp';

import { Component } from '@angular/core';

@Component({
  imports: [MgnpInputOtp, MgnpInputOtpInput, MgnpInputOtpSlot],
  template: `
    <div class="flex flex-col gap-y-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgnpInputOtp [variant]="variant">
          <input mgnpInputOtpInput />

          @for (_ of slots; track $index) {
            <div mgnpInputOtpSlot></div>
          }
        </div>
      }
    </div>
  `,
})
export default class InputOtp {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgnpInputOtpCva['variant'][];
  readonly slots = Array.from({ length: 6 }, (_, i) => i);
}
