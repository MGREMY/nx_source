import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorWheel } from '@mgremy/styles';
import { injectColorWheelState, NgpColorWheel, provideColorWheelState } from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorWheel]',
  providers: [provideColorWheelState()],
  host: {
    'data-mg-slot': 'color-wheel',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorWheel,
      inputs: [
        'ngpColorWheelValue:mgColorWheelValue',
        'ngpColorWheelDefaultValue:mgColorWheelDefaultValue',
        'ngpColorWheelColorSpace:mgColorWheelColorSpace',
        'ngpColorWheelDisabled:mgColorWheelDisabled',
      ],
      outputs: ['ngpColorWheelValueChange:mgColorWheelValueChange'],
    },
  ],
  exportAs: 'mgColorWheel',
})
export class MgColorWheel {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorWheelState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorWheel({ variant: this.variant() }));
}
