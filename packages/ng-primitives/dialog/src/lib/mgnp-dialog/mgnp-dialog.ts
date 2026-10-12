import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import { injectDialogState, NgpDialog, provideDialogState } from 'ng-primitives/dialog';

export type MgnpDialogCva = MgnpDialogOverlayCva;

export const [mgnpDialogVariants, provideMgnpDialogConfig, injectMgnpDialogConfig] =
  createMgnpComponent<MgnpDialogCva>('dialog', {
    variant: 'default',
    mode: 'modal',
    position: 'end',
  });

@Directive({
  selector: '[mgnpDialog]',
  providers: [provideDialogState()],
  hostDirectives: [
    {
      directive: NgpDialog,
      inputs: ['ngpDialogRole:mgnpDialogRole', 'ngpDialogModal:mgnpDialogModal'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDialog',
})
export class MgnpDialog {
  private readonly _overlay = inject(MgnpDialogOverlay);

  public readonly state = injectDialogState();

  public constructor() {
    classes(() =>
      mgnpDialogVariants({
        variant: this._overlay.variant(),
        mode: this._overlay.mode(),
        position: this._overlay.drawerPosition(),
      })
    );
  }
}
