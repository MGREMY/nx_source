import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorSliderThumbState,
  NgpColorSliderThumb,
  provideColorSliderThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorSliderThumbCva = MgnpColorPickerCva;

export const [
  mgnpColorSliderThumbVariants,
  provideMgnpColorSliderThumbConfig,
  injectMgnpColorSliderThumbConfig,
] = createMgnpComponent<MgnpColorSliderThumbCva>('color-slider-thumb', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpColorSliderThumb]',
  providers: [provideColorSliderThumbState()],
  hostDirectives: [
    {
      directive: NgpColorSliderThumb,
      inputs: [],
      outputs: [
        'ngpColorSliderThumbDragStart:mgnpColorSliderThumbDragStart',
        'ngpColorSliderThumbDragEnd:mgnpColorSliderThumbDragEnd',
      ],
    },
  ],
  exportAs: 'mgnpColorSliderThumb',
})
export class MgnpColorSliderThumb {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorSliderThumbConfig();
  readonly state = injectColorSliderThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorSliderThumbVariants({ variant: this.variant() }));
  }
}
