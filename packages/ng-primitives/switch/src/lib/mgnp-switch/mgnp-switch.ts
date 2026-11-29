import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectSwitchState, NgpSwitch, provideSwitchState } from 'ng-primitives/switch';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgnpSwitchCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpSwitchVariants, provideMgnpSwitchConfig, injectMgnpSwitchConfig] =
  createMgnpComponent<MgnpSwitchCva>('switch', { variant: 'default' });

@Directive({
  selector: '[mgnpSwitch]',
  providers: [provideSwitchState(), provideValueAccessor(MgnpSwitch)],
  host: {
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpSwitch,
      inputs: ['ngpSwitchChecked:mgnpSwitchChecked', 'ngpSwitchDisabled:mgnpSwitchDisabled'],
      outputs: ['ngpSwitchCheckedChange:mgnpSwitchCheckedChange'],
    },
  ],
  exportAs: 'mgnpSwitch',
})
export class MgnpSwitch implements ControlValueAccessor {
  readonly config = injectMgnpSwitchConfig();
  readonly state = injectSwitchState();

  protected onChangeFn?: ChangeFn<boolean>;
  protected onTouchedFn?: TouchedFn;

  readonly variant = input<MgnpSwitchCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpSwitchVariants({ variant: this.variant() }));

    this.state()
      .checkedChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChangeFn?.(value));
  }

  writeValue(value: boolean): void {
    this.state().setChecked(value);
  }

  registerOnChange(fn: ChangeFn<boolean>): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: TouchedFn): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(value: boolean): void {
    this.state().setDisabled(value);
  }
}
