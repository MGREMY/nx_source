import { MgnpColorPicker, MgnpColorPickerCva } from '../mgnp-color-picker/mgnp-color-picker';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectColorSliderTrackState,
  NgpColorSliderTrack,
  provideColorSliderTrackState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

export type MgnpColorSliderTrackCva = MgnpColorPickerCva;

export const [
  mgnpColorSliderTrackVariants,
  provideMgnpColorSliderTrackConfig,
  injectMgnpColorSliderTrackConfig,
] = createMgnpComponent<MgnpColorSliderTrackCva>('color-slider-track', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpColorSliderTrack]',
  providers: [provideColorSliderTrackState()],
  hostDirectives: [
    {
      directive: NgpColorSliderTrack,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpColorSliderTrack',
})
export class MgnpColorSliderTrack {
  private readonly _colorPicker = inject(MgnpColorPicker, { optional: true });

  readonly config = injectMgnpColorSliderTrackConfig();
  readonly state = injectColorSliderTrackState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? this.config.variant);

  constructor() {
    classes(() => mgnpColorSliderTrackVariants({ variant: this.variant() }));
  }
}
