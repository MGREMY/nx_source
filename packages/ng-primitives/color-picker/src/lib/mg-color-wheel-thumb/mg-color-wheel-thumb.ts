import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorWheelThumbState,
  NgpColorWheelThumb,
  provideColorWheelThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorWheelThumbCva = MgnpColorPickerCva;

export const [
  mgnpColorWheelThumbVariants,
  provideMgnpColorWheelThumbConfig,
  injectMgnpColorWheelThumbConfig,
] = createMgnpComponent<MgnpColorWheelThumbCva>('color-wheel-thumb', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpColorWheelThumb]',
  providers: [provideColorWheelThumbState()],
  hostDirectives: [
    {
      directive: NgpColorWheelThumb,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpColorWheelThumb',
})
export class MgnpColorWheelThumb {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorWheelThumbConfig();
  readonly state = injectColorWheelThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorWheelThumbVariants({ variant: this.variant() }));
  }
}
