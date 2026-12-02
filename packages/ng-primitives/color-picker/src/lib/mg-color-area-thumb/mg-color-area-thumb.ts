import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorAreaThumb } from '@mgremy/styles';
import {
  injectColorAreaThumbState,
  NgpColorAreaThumb,
  provideColorAreaThumbState,
} from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorAreaThumb]',
  providers: [provideColorAreaThumbState()],
  host: {
    'data-mg-slot': 'color-area-thumb',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpColorAreaThumb],
  exportAs: 'mgColorAreaThumb',
})
export class MgColorAreaThumb {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorAreaThumbState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorAreaThumb({ variant: this.variant() }));
}
