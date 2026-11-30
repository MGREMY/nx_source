import { MgInputOtp, MgInputOtpConfig, MgInputOtpInput, MgInputOtpSlot } from '@mgremy/ng-primitives/input-otp';

import { Component } from '@angular/core';

@Component({
  imports: [MgInputOtp, MgInputOtpInput, MgInputOtpSlot],
  template: `
    <div class="flex flex-col gap-y-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgInputOtp [variant]="variant">
          <input mgInputOtpInput />

          @for (_ of slots; track $index) {
            <div mgInputOtpSlot></div>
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
  ] as MgInputOtpConfig['variant'][];
  readonly slots = Array.from({ length: 6 }, (_, i) => i);
}
