import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { NgpToast } from 'ng-primitives/toast';

export type MgnpToastCva = {
  variant: 'default';
};

export const [mgnpToastVariants, provideMgnpToastConfig, injectMgnpToastConfig] =
  createMgnpComponent<MgnpToastCva>('toast', { variant: 'default' });

@Directive({
  selector: '[mgnpToast]',
  hostDirectives: [
    {
      directive: NgpToast,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpToast',
})
export class MgnpToast {
  readonly config = injectMgnpToastConfig();

  readonly variant = input<MgnpToastCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpToastVariants({ variant: this.variant() }));
  }
}
