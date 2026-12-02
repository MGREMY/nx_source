import { createMgConfig } from '@mgremy/ng-primitives';
import { popover, type PopoverVariant } from '@mgremy/styles';
import { injectPopoverState, NgpPopover, providePopoverState } from 'ng-primitives/popover';

import { computed, Directive, input } from '@angular/core';

export type MgPopoverConfig = {
  variant: PopoverVariant;
};

export const [provideMgPopoverConfig, injectMgPopoverConfig] = createMgConfig<MgPopoverConfig>(
  'popover',
  { variant: 'default' }
);

@Directive({
  selector: '[mgPopover]',
  providers: [providePopoverState()],
  host: {
    'data-mg-slot': 'popover',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpPopover],
  exportAs: 'mgPopover',
})
export class MgPopover {
  readonly config = injectMgPopoverConfig();
  readonly state = injectPopoverState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<PopoverVariant>(this.config.variant);

  protected readonly classes = computed(() => popover({ variant: this.variant() }));
}
