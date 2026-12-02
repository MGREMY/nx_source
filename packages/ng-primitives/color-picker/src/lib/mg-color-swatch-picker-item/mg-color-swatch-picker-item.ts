import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorSwatchPickerItem } from '@mgremy/styles';
import {
  injectColorSwatchPickerItemState,
  NgpColorSwatchPickerItem,
  provideColorSwatchPickerItemState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorSwatchPickerItem]',
  providers: [provideColorSwatchPickerItemState()],
  host: {
    'data-mg-slot': 'color-swatch-picker-item',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpColorSwatchPickerItem,
      inputs: [
        'ngpColorSwatchPickerItem:mgColorSwatchPickerItem',
        'ngpColorSwatchPickerItemDisabled:mgColorSwatchPickerItemDisabled',
      ],
    },
  ],
  exportAs: 'mgColorSwatchPickerItem',
})
export class MgColorSwatchPickerItem {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorSwatchPickerItemState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() =>
    colorSwatchPickerItem({
      variant: this.variant(),
    })
  );
}
