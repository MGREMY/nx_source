import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorArea } from '@mgremy/styles';
import { injectColorAreaState, NgpColorArea, provideColorAreaState } from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorArea]',
  providers: [provideColorAreaState()],
  host: {
    'data-mg-slot': 'color-area',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorArea,
      inputs: [
        'ngpColorAreaValue:mgColorAreaValue',
        'ngpColorAreaDefaultValue:mgColorAreaDefaultValue',
        'ngpColorAreaXChannel:mgColorAreaXChannel',
        'ngpColorAreaYChannel:mgColorAreaYChannel',
        'ngpColorAreaColorSpace:mgColorAreaColorSpace',
        'ngpColorAreaDisabled:mgColorAreaDisabled',
      ],
      outputs: ['ngpColorAreaValueChange:mgColorAreaValueChange'],
    },
  ],
  exportAs: 'mgColorArea',
})
export class MgColorArea {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorAreaState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorArea({ variant: this.variant() }));
}
