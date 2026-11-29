import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorSwatchPickerState,
  NgpColorSwatchPicker,
  provideColorSwatchPickerState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorSwatchPickerCva = MgnpColorPickerCva;

export const [
  mgnpColorSwatchPickerVariants,
  provideMgnpColorSwatchPickerConfig,
  injectMgnpColorSwatchPickerConfig,
] = createMgnpComponent<MgnpColorSwatchPickerCva>('color-swatch-picker', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpColorSwatchPicker]',
  providers: [provideColorSwatchPickerState()],
  hostDirectives: [
    {
      directive: NgpColorSwatchPicker,
      inputs: [
        'ngpColorSwatchPickerValue:mgnpColorSwatchPickerValue',
        'ngpColorSwatchPickerDefaultValue:mgnpColorSwatchPickerDefaultValue',
        'ngpColorSwatchPickerOrientation:mgnpColorSwatchPickerOrientation',
        'ngpColorSwatchPickerDisabled:mgnpColorSwatchPickerDisabled',
      ],
      outputs: ['ngpColorSwatchPickerValueChange:mgnpColorSwatchPickerValueChange'],
    },
  ],
  exportAs: 'mgnpColorSwatchPicker',
})
export class MgnpColorSwatchPicker {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorSwatchPickerConfig();
  readonly state = injectColorSwatchPickerState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() =>
      mgnpColorSwatchPickerVariants({
        variant: this.variant(),
      })
    );
  }
}
