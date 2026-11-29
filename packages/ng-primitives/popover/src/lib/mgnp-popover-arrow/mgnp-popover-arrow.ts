import { MgnpPopover, MgnpPopoverCva } from '../mgnp-popover/mgnp-popover';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectPopoverArrowState,
  NgpPopoverArrow,
  providePopoverArrowState,
} from 'ng-primitives/popover';

import { Directive, inject } from '@angular/core';

export type MgnpPopoverArrowCva = MgnpPopoverCva;

export const [
  mgnpPopoverArrowVariants,
  provideMgnpPopoverArrowConfig,
  injectMgnpPopoverArrowConfig,
] = createMgnpComponent<MgnpPopoverArrowCva>('popover-arrow', { variant: 'default' });

@Directive({
  selector: '[mgnpPopoverArrow]',
  providers: [providePopoverArrowState()],
  hostDirectives: [
    {
      directive: NgpPopoverArrow,
      inputs: ['ngpPopoverArrowPadding:mgnpPopoverArrowPadding'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPopoverArrow',
})
export class MgnpPopoverArrow {
  private readonly _popover = inject(MgnpPopover);

  readonly config = injectMgnpPopoverArrowConfig();
  readonly state = injectPopoverArrowState();

  readonly variant = this._popover.variant;

  constructor() {
    classes(() => mgnpPopoverArrowVariants({ variant: this.variant() }));
  }
}
