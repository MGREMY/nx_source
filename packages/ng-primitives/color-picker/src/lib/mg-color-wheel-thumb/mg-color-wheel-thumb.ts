import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorWheelThumb } from '@mgremy/styles';
import {
  injectColorWheelThumbState,
  NgpColorWheelThumb,
  provideColorWheelThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorWheelThumb]',
  providers: [provideColorWheelThumbState()],
  host: {
    'data-mg-slot': 'color-wheel-thumb',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpColorWheelThumb],
  exportAs: 'mgColorWheelThumb',
})
export class MgColorWheelThumb {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorWheelThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorWheelThumb({ variant: this.variant() }));
}
