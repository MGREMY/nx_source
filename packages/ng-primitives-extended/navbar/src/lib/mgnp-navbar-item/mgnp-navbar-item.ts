import { MgnpNavbarContent } from '../mgnp-navbar-content/mgnp-navbar-content';
import { MgnpNavbar, MgnpNavbarCva } from '../mgnp-navbar/mgnp-navbar';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';

export type MgnpNavbarItemCva = MgnpNavbarCva;

export const [mgnpNavbarItemVariants, provideMgnpNavbarItemConfig, injectMgnpNavbarItemConfig] =
  createMgnpComponent<MgnpNavbarItemCva>('navbar-item', { variant: 'default' });

@Directive({
  selector: '[mgnpNavbarItem]',
  providers: [],
  host: {
    '(click)': 'onClick()',
  },
  hostDirectives: [],
  exportAs: 'mgnpNavbarItem',
})
export class MgnpNavbarItem {
  private readonly _navbar = inject(MgnpNavbar);
  private readonly _navbarContent = inject(MgnpNavbarContent);

  readonly config = injectMgnpNavbarItemConfig();

  readonly variant = this._navbar.variant;

  constructor() {
    classes(() => mgnpNavbarItemVariants({ variant: this.variant() }));
  }

  protected onClick(): void {
    this._navbarContent.toggle(false);
  }
}
