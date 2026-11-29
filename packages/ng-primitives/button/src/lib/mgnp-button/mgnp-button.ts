import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectButtonState, NgpButton, provideButtonState } from 'ng-primitives/button';

import { Directive, input } from '@angular/core';

export type MgnpButtonCva = {
  variant: 'default' | 'ghost' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};

export const [mgnpButtonVariants, provideMgnpButtonConfig, injectMgnpButtonConfig] =
  createMgnpComponent<MgnpButtonCva>('button', {
    variant: 'default',
    size: 'md',
  });

@Directive({
  selector: `[mgnpButton]`,
  providers: [provideButtonState()],
  hostDirectives: [
    {
      directive: NgpButton,
      inputs: ['disabled:disabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpButton',
})
export class MgnpButton {
  readonly config = injectMgnpButtonConfig();
  readonly state = injectButtonState();

  readonly variant = input<MgnpButtonCva['variant']>(this.config.variant);
  readonly size = input<MgnpButtonCva['size']>(this.config.size);

  constructor() {
    classes(() => mgnpButtonVariants({ variant: this.variant(), size: this.size() }));
  }
}
