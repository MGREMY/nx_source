import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorSliderState,
  NgpColorSlider,
  provideColorSliderState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorSliderCva = MgnpColorPickerCva;

export const [mgnpColorSliderVariants, provideMgnpColorSliderConfig, injectMgnpColorSliderConfig] =
  createMgnpComponent<MgnpColorSliderCva>('color-slider', {
    variant: 'default',
  });

@Directive({
  selector: '[mgnpColorSlider]',
  providers: [provideColorSliderState()],
  hostDirectives: [
    {
      directive: NgpColorSlider,
      inputs: [
        'ngpColorSliderValue:mgnpColorSliderValue',
        'ngpColorSliderDefaultValue:mgnpColorSliderDefaultValue',
        'ngpColorSliderChannel:mgnpColorSliderChannel',
        'ngpColorSliderColorSpace:mgnpColorSliderColorSpace',
        'ngpColorSliderOrientation:mgnpColorSliderOrientation',
        'ngpColorSliderDisabled:mgnpColorSliderDisabled',
      ],
      outputs: ['ngpColorSliderValueChange:mgnpColorSliderValueChange'],
    },
  ],
  exportAs: 'mgnpColorSlider',
})
export class MgnpColorSlider {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorSliderConfig();
  readonly state = injectColorSliderState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorSliderVariants({ variant: this.variant() }));
  }
}
