import { createMgConfig } from '@mgremy/ng-primitives';
import { switchRoot, type SwitchVariant } from '@mgremy/styles';
import { injectSwitchState, NgpSwitch, provideSwitchState } from 'ng-primitives/switch';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { computed, Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgSwitchConfig = {
  variant: SwitchVariant;
};

export const [provideMgSwitchConfig, injectMgSwitchConfig] = createMgConfig<MgSwitchConfig>(
  'switch',
  { variant: 'default' }
);

/**
 * A switch toggling a boolean value, usable as a form control.
 * @playground mgSwitchDisabled
 */
@Directive({
  selector: '[mgSwitch]',
  providers: [provideSwitchState(), provideValueAccessor(MgSwitch)],
  host: {
    'data-mg-slot': 'switch',
    '[class]': 'classes()',
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpSwitch,
      inputs: ['ngpSwitchChecked:mgSwitchChecked', 'ngpSwitchDisabled:mgSwitchDisabled'],
      outputs: ['ngpSwitchCheckedChange:mgSwitchCheckedChange'],
    },
  ],
  exportAs: 'mgSwitch',
})
export class MgSwitch implements ControlValueAccessor {
  readonly config = injectMgSwitchConfig();
  readonly state = injectSwitchState();

  protected onChangeFn?: ChangeFn<boolean>;
  protected onTouchedFn?: TouchedFn;

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<SwitchVariant>(this.config.variant);

  protected readonly classes = computed(() => switchRoot({ variant: this.variant() }));

  constructor() {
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
