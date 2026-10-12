import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDialogTitleState,
  NgpDialogTitle,
  provideDialogTitleState,
} from 'ng-primitives/dialog';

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

  public readonly config = injectMgnpDialogTitleConfig();
  public readonly state = injectDialogTitleState();

  public constructor() {
    classes(() =>
      mgnpDialogTitleVariants({
        variant: this._overlay.variant(),
        mode: this._overlay.mode(),
        position: this._overlay.drawerPosition(),
      })
    );
  }
}
