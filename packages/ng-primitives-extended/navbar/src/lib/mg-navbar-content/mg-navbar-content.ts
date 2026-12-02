import { MgNavbar } from '../mg-navbar/mg-navbar';

import { navbarContent } from '@mgremy/styles';

import { computed, Directive, inject, signal } from '@angular/core';

@Directive({
  selector: '[mgNavbarContent], div[mgNavbarContent]',
  providers: [],
  host: {
    'data-mg-slot': 'navbar-content',
    '[class]': 'classes()',
    '[attr.data-mg-navbar-content-enter]': 'isOpen() === true ? true : null',
    '[attr.data-mg-navbar-content-exit]': 'isOpen() === false ? true : null',
    '[attr.data-mg-navbar-content-is-always-open]': 'isAlwaysOpen() === true ? true : null',
  },
  hostDirectives: [],
  exportAs: 'mgNavbarContent',
})
export class MgNavbarContent {
  private readonly _navbar = inject(MgNavbar);
  private readonly _isOpen = signal(false);

  /** Variant of the navbar: the part follows it */
  readonly variant = this._navbar.variant;
  readonly isAlwaysOpen = this._navbar.isAlwaysOpen;
  readonly isOpen = this._isOpen.asReadonly();

  protected readonly classes = computed(() => navbarContent({ variant: this.variant() }));

  toggle(newVal?: boolean | undefined): void {
    if (newVal === undefined) {
      const value = this._isOpen();
      newVal = !value;
    }

    this._isOpen.set(newVal);
  }
}
