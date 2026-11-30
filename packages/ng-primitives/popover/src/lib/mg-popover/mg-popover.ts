import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectPopoverState, NgpPopover, providePopoverState } from 'ng-primitives/popover';

import { Directive, input } from '@angular/core';

export type MgnpPopoverCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpPopoverVariants, provideMgnpPopoverConfig, injectMgnpPopoverConfig] =
  createMgnpComponent<MgnpPopoverCva>('popover', { variant: 'default' });

@Directive({
  selector: '[mgnpPopover]',
  providers: [providePopoverState()],
  hostDirectives: [
    {
      directive: NgpPopover,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPopover',
})
export class MgnpPopover {
  readonly config = injectMgnpPopoverConfig();
  readonly state = injectPopoverState();

  readonly variant = input<MgnpPopoverCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpPopoverVariants({ variant: this.variant() }));
  }
}
