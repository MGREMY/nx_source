import { MgPopover } from '../mg-popover/mg-popover';

import { popoverArrow } from '@mgremy/styles';
import {
  injectPopoverArrowState,
  NgpPopoverArrow,
  providePopoverArrowState,
} from 'ng-primitives/popover';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPopoverArrow]',
  providers: [providePopoverArrowState()],
  host: {
    'data-mg-slot': 'popover-arrow',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPopoverArrow,
      inputs: ['ngpPopoverArrowPadding:mgPopoverArrowPadding'],
    },
  ],
  exportAs: 'mgPopoverArrow',
})
export class MgPopoverArrow {
  private readonly _popover = inject(MgPopover);
  readonly state = injectPopoverArrowState();

  /** Variant of the popover: the part follows it */
  readonly variant = this._popover.variant;

  protected readonly classes = computed(() => popoverArrow({ variant: this.variant() }));
}
