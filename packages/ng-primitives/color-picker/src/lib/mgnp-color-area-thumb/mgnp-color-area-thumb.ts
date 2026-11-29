import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorAreaThumbState,
  NgpColorAreaThumb,
  provideColorAreaThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorAreaThumbCva = MgnpColorPickerCva;

export const [
  mgnpColorAreaThumbVariants,
  provideMgnpColorAreaThumbConfig,
  injectMgnpColorAreaThumbConfig,
] = createMgnpComponent<MgnpColorAreaThumbCva>('color-area-thumb', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpColorAreaThumb]',
  providers: [provideColorAreaThumbState()],
  hostDirectives: [
    {
      directive: NgpColorAreaThumb,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpColorAreaThumb',
})
export class MgnpColorAreaThumb {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorAreaThumbConfig();
  readonly state = injectColorAreaThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorAreaThumbVariants({ variant: this.variant() }));
  }
}
