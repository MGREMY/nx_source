import { createMgConfig } from '@mgremy/ng-primitives';
import { checkbox, type CheckboxSize, type CheckboxVariant } from '@mgremy/styles';
import { injectCheckboxState, NgpCheckbox, provideCheckboxState } from 'ng-primitives/checkbox';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { computed, Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgCheckboxConfig = {
  variant: CheckboxVariant;
  size: CheckboxSize;
};

export const [provideMgCheckboxConfig, injectMgCheckboxConfig] = createMgConfig<MgCheckboxConfig>(
  'checkbox',
  { variant: 'default', size: 'md' }
);

@Directive({
  selector: '[mgCheckbox]',
  providers: [provideCheckboxState(), provideValueAccessor(MgCheckbox)],
  host: {
    'data-mg-slot': 'checkbox',
    '[class]': 'classes()',
    '(focusout)': 'onTouchedFn?.()',
  },
  hostDirectives: [
    {
      directive: NgpCheckbox,
      inputs: [
        'ngpCheckboxChecked:mgCheckboxChecked',
        'ngpCheckboxDefaultChecked:mgCheckboxDefaultChecked',
        'ngpCheckboxIndeterminate:mgCheckboxIndeterminate',
        'ngpCheckboxRequired:mgCheckboxRequired',
        'ngpCheckboxDisabled:mgCheckboxDisabled',
      ],
      outputs: [
        'ngpCheckboxCheckedChange:mgCheckboxCheckedChange',
        'ngpCheckboxIndeterminateChange:mgCheckboxIndeterminateChange',
      ],
    },
  ],
  exportAs: 'mgCheckbox',
})
export class MgCheckbox implements ControlValueAccessor {
  readonly config = injectMgCheckboxConfig();
  readonly state = injectCheckboxState();

  protected onChangeFn?: ChangeFn<boolean>;
  protected onTouchedFn?: TouchedFn;

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<CheckboxVariant>(this.config.variant);
  /**
   * Size of the component and of its parts. Defaults to the `size` of the application config.
   * @default 'md'
   */
  readonly size = input<CheckboxSize>(this.config.size);

  protected readonly classes = computed(() =>
    checkbox({ variant: this.variant(), size: this.size() })
  );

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
