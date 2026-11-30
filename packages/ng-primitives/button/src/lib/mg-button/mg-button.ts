import { createMgConfig } from '@mgremy/ng-primitives';
import { button, type ButtonSize, type ButtonVariant } from '@mgremy/styles';
import { injectButtonState, NgpButton, provideButtonState } from 'ng-primitives/button';

import { computed, Directive, input } from '@angular/core';

export type MgButtonConfig = {
  variant: ButtonVariant;
  size: ButtonSize;
};

export const [provideMgButtonConfig, injectMgButtonConfig] = createMgConfig<MgButtonConfig>(
  'button',
  {
    variant: 'default',
    size: 'md',
  }
);

@Directive({
  selector: '[mgButton]',
  providers: [provideButtonState()],
  host: {
    'data-mg-slot': 'button',
    '[class]': 'classes()',
  },
  hostDirectives: [{ directive: NgpButton, inputs: ['disabled'] }],
  exportAs: 'mgButton',
})
export class MgButton {
  readonly config = injectMgButtonConfig();
  readonly state = injectButtonState();

  readonly variant = input<ButtonVariant>(this.config.variant);
  readonly size = input<ButtonSize>(this.config.size);

  protected readonly classes = computed(() =>
    button({ variant: this.variant(), size: this.size() })
  );
}
