import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSlider } from '@mgremy/styles';
import {
  injectColorSliderState,
  NgpColorSlider,
  provideColorSliderState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSlider]',
  providers: [provideColorSliderState()],
  host: {
    'data-mg-slot': 'color-slider',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorSlider,
      inputs: [
        'ngpColorSliderValue:mgColorSliderValue',
        'ngpColorSliderDefaultValue:mgColorSliderDefaultValue',
        'ngpColorSliderChannel:mgColorSliderChannel',
        'ngpColorSliderColorSpace:mgColorSliderColorSpace',
        'ngpColorSliderOrientation:mgColorSliderOrientation',
        'ngpColorSliderDisabled:mgColorSliderDisabled',
      ],
      outputs: ['ngpColorSliderValueChange:mgColorSliderValueChange'],
    },
  ],
  exportAs: 'mgColorSlider',
})
export class MgColorSlider {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSliderState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorSlider({ variant: this.variant() }));
}
