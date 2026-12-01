import { createMgConfig } from '@mgremy/ng-primitives';
import { navbar, type NavbarVariant } from '@mgremy/styles';

import { booleanAttribute, computed, Directive, input } from '@angular/core';

export type MgNavbarConfig = {
  variant: NavbarVariant;
};

export const [provideMgNavbarConfig, injectMgNavbarConfig] = createMgConfig<MgNavbarConfig>(
  'navbar',
  { variant: 'default' }
);

@Directive({
  selector: '[mgNavbar], nav[mgNavbar]',
  providers: [],
  host: {
    'data-mg-slot': 'navbar',
    '[class]': 'classes()',
    '[attr.data-mg-navbar-is-always-open]': 'isAlwaysOpen() === true ? true : null',
  },
  hostDirectives: [],
  exportAs: 'mgNavbar',
})
export class MgNavbar {
  readonly config = injectMgNavbarConfig();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<NavbarVariant>(this.config.variant);
  /**
   * Keeps the content open on every screen size, instead of collapsing it behind a toggle on small screens.
   * @default false
   */
  readonly isAlwaysOpen = input<boolean, unknown>(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => navbar({ variant: this.variant() }));
}
