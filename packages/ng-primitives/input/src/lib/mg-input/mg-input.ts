import { createMgConfig } from '@mgremy/ng-primitives';
import { input as inputRecipe, type InputVariant } from '@mgremy/styles';
import { injectInputState, NgpInput, provideInputState } from 'ng-primitives/input';

import { computed, Directive, input } from '@angular/core';

export type MgInputConfig = {
  variant: InputVariant;
};

export const [provideMgInputConfig, injectMgInputConfig] = createMgConfig<MgInputConfig>('input', {
  variant: 'default',
});

@Directive({
  selector: '[mgInput]',
  providers: [provideInputState()],
  host: {
    'data-mg-slot': 'input',
    '[class]': 'classes()',
  },
  hostDirectives: [{ directive: NgpInput, inputs: ['disabled'] }],
  exportAs: 'mgInput',
})
export class MgInput {
  readonly config = injectMgInputConfig();
  readonly state = injectInputState();

  readonly variant = input<InputVariant>(this.config.variant);

  protected readonly classes = computed(() => inputRecipe({ variant: this.variant() }));
}
