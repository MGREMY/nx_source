import { MgnpNavbar, MgnpNavbarCva } from '../mgnp-navbar/mgnp-navbar';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject, signal } from '@angular/core';

export type MgnpNavbarContentCva = MgnpNavbarCva;

export const [
  mgnpNavbarContentVariants,
  provideMgnpNavbarContentConfig,
  injectMgnpNavbarContentConfig,
] = createMgnpComponent<MgnpNavbarContentCva>('navbar-content', { variant: 'default' });

@Directive({
  selector: '[mgnpNavbarContent], div[mgnpNavbarContent]',
  providers: [],
  host: {
    '[attr.data-mgnp-navbar-content-enter]': 'isOpen() === true ? true : null',
    '[attr.data-mgnp-navbar-content-exit]': 'isOpen() === false ? true : null',
    '[attr.data-mgnp-navbar-content-is-always-open]': 'isAlwaysOpen() === true ? true : null',
  },
  hostDirectives: [],
  exportAs: 'mgnpNavbarContent',
})
export class MgnpNavbarContent {
  private readonly _navbar = inject(MgnpNavbar);
  private readonly _isOpen = signal(false);

  readonly config = injectMgnpNavbarContentConfig();

  readonly variant = this._navbar.variant;
  readonly isAlwaysOpen = this._navbar.isAlwaysOpen;
  readonly isOpen = this._isOpen.asReadonly();

  constructor() {
    classes(() => mgnpNavbarContentVariants({ variant: this.variant() }));
  }

  toggle(newVal?: boolean | undefined): void {
    if (newVal === undefined) {
      const value = this._isOpen();
      newVal = !value;
    }

    this._isOpen.set(newVal);
  }
}
