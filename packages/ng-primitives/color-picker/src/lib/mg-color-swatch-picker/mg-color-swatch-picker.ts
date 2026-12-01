import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSwatchPicker } from '@mgremy/styles';
import {
  injectColorSwatchPickerState,
  NgpColorSwatchPicker,
  provideColorSwatchPickerState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSwatchPicker]',
  providers: [provideColorSwatchPickerState()],
  host: {
    'data-mg-slot': 'color-swatch-picker',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorSwatchPicker,
      inputs: [
        'ngpColorSwatchPickerValue:mgColorSwatchPickerValue',
        'ngpColorSwatchPickerDefaultValue:mgColorSwatchPickerDefaultValue',
        'ngpColorSwatchPickerOrientation:mgColorSwatchPickerOrientation',
        'ngpColorSwatchPickerDisabled:mgColorSwatchPickerDisabled',
      ],
      outputs: ['ngpColorSwatchPickerValueChange:mgColorSwatchPickerValueChange'],
    },
  ],
  exportAs: 'mgColorSwatchPicker',
})
export class MgColorSwatchPicker {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSwatchPickerState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    colorSwatchPicker({
      variant: this.variant(),
    })
  );
}
