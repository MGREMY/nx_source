import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDialogTitleState,
  NgpDialogTitle,
  provideDialogTitleState,
} from 'ng-primitives/dialog';

import { Directive, inject } from '@angular/core';

export type MgnpDialogTitleCva = MgnpDialogOverlayCva;

export const [mgnpDialogTitleVariants, provideMgnpDialogTitleConfig, injectMgnpDialogTitleConfig] =
  createMgnpComponent<MgnpDialogTitleCva>('dialog-title', {
    variant: 'default',
    mode: 'modal',
    position: 'end',
  });

@Directive({
  selector: '[mgnpDialogTitle]',
  providers: [provideDialogTitleState()],
  hostDirectives: [
    {
      directive: NgpDialogTitle,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDialogTitle',
})
export class MgnpDialogTitle {
  private readonly _overlay = inject(MgnpDialogOverlay);

  readonly config = injectMgnpDialogTitleConfig();
  readonly state = injectDialogTitleState();

  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  constructor() {
    classes(() =>
      mgnpDialogTitleVariants({
        variant: this.variant(),
        mode: this.mode(),
        position: this.drawerPosition(),
      })
    );
  }
}
