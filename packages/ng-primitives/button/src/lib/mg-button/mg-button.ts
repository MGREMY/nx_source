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

/**
 * A button, on a native `<button>` or `<a>`, with hover, press and focus states.
 * @playground disabled
 */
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

  /**
   * Color variant. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<ButtonVariant>(this.config.variant);
  /**
   * Size. Defaults to the `size` of the application config.
   * @default 'md'
   */
  readonly size = input<ButtonSize>(this.config.size);

  protected readonly classes = computed(() =>
    button({ variant: this.variant(), size: this.size() })
  );
}
