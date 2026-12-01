import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSliderTrack } from '@mgremy/styles';
import {
  injectColorSliderTrackState,
  NgpColorSliderTrack,
  provideColorSliderTrackState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSliderTrack]',
  providers: [provideColorSliderTrackState()],
  host: {
    'data-mg-slot': 'color-slider-track',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpColorSliderTrack],
  exportAs: 'mgColorSliderTrack',
})
export class MgColorSliderTrack {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSliderTrackState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorSliderTrack({ variant: this.variant() }));
}
