import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSwatch } from '@mgremy/styles';
import {
  injectColorSwatchState,
  NgpColorSwatch,
  provideColorSwatchState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSwatch]',
  providers: [provideColorSwatchState()],
  host: {
    'data-mg-slot': 'color-swatch',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorSwatch,
      inputs: ['ngpColorSwatch:mgColorSwatch', 'ngpColorSwatchLabel:mgColorSwatchLabel'],
    },
  ],
  exportAs: 'mgColorSwatch',
})
export class MgColorSwatch {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSwatchState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorSwatch({ variant: this.variant() }));
}
