import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSliderThumb } from '@mgremy/styles';
import {
  injectColorSliderThumbState,
  NgpColorSliderThumb,
  provideColorSliderThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSliderThumb]',
  providers: [provideColorSliderThumbState()],
  host: {
    'data-mg-slot': 'color-slider-thumb',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorSliderThumb,
      inputs: [],
      outputs: [
        'ngpColorSliderThumbDragStart:mgColorSliderThumbDragStart',
        'ngpColorSliderThumbDragEnd:mgColorSliderThumbDragEnd',
      ],
    },
  ],
  exportAs: 'mgColorSliderThumb',
})
export class MgColorSliderThumb {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSliderThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorSliderThumb({ variant: this.variant() }));
}
