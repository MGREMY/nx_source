import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorSwatchState,
  NgpColorSwatch,
  provideColorSwatchState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorSwatchCva = MgnpColorPickerCva;

export const [mgnpColorSwatchVariants, provideMgnpColorSwatchConfig, injectMgnpColorSwatchConfig] =
  createMgnpComponent<MgnpColorSwatchCva>('color-swatch', {
    variant: 'default',
  });

@Directive({
  selector: '[mgnpColorSwatch]',
  providers: [provideColorSwatchState()],
  hostDirectives: [
    {
      directive: NgpColorSwatch,
      inputs: ['ngpColorSwatch:mgnpColorSwatch', 'ngpColorSwatchLabel:mgnpColorSwatchLabel'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpColorSwatch',
})
export class MgnpColorSwatch {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorSwatchConfig();
  readonly state = injectColorSwatchState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorSwatchVariants({ variant: this.variant() }));
  }
}
