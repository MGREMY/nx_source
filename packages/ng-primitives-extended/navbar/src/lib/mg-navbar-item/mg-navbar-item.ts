import { MgNavbarContent } from '../mg-navbar-content/mg-navbar-content';
import { MgNavbar } from '../mg-navbar/mg-navbar';

import { navbarItem } from '@mgremy/styles';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgNavbarItem]',
  providers: [],
  host: {
    'data-mg-slot': 'navbar-item',
    '[class]': 'classes()',
    '(click)': 'onClick()',
  },
  hostDirectives: [],
  exportAs: 'mgNavbarItem',
})
export class MgNavbarItem {
  private readonly _navbar = inject(MgNavbar);
  private readonly _navbarContent = inject(MgNavbarContent);

  /** Variant of the navbar: the part follows it */
  readonly variant = this._navbar.variant;

  protected readonly classes = computed(() => navbarItem({ variant: this.variant() }));

  protected onClick(): void {
    this._navbarContent.toggle(false);
  }
}
