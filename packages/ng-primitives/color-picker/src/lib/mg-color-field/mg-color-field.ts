import { MgColorPicker } from '../mg-color-picker/mg-color-picker';

import { colorField } from '@mgremy/styles';
import { injectColorFieldState, NgpColorField, provideColorFieldState } from 'ng-primitives/color';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgColorField]',
  providers: [provideColorFieldState()],
  host: {
    'data-mg-slot': 'color-field',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpColorField],
  exportAs: 'mgColorField',
})
export class MgColorField {
  private readonly _colorPicker = inject(MgColorPicker, { optional: true });
  readonly state = injectColorFieldState();

  readonly variant = computed(() => this._colorPicker?.variant() ?? 'default');

  protected readonly classes = computed(() => colorField({ variant: this.variant() }));
}
