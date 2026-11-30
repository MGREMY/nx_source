import { MgInputOtp } from '../mg-input-otp/mg-input-otp';

import { inputOtpSlot } from '@mgremy/styles';
import { NgpInputOtpSlot } from 'ng-primitives/input-otp';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgInputOtpSlot]',
  providers: [],
  host: {
    'data-mg-slot': 'input-otp-slot',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpInputOtpSlot],
  exportAs: 'mgInputOtpSlot',
})
export class MgInputOtpSlot {
  private readonly _inputOtp = inject(MgInputOtp);

  /** Variant of the inputOtp: the part follows it */
  readonly variant = this._inputOtp.variant;
  readonly size = this._inputOtp.size;

  protected readonly classes = computed(() =>
    inputOtpSlot({ variant: this.variant(), size: this.size() })
  );
}
