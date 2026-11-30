import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectDialogState, NgpDialog, provideDialogState } from 'ng-primitives/dialog';

import { Directive, inject } from '@angular/core';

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

  readonly state = injectDialogState();

  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  constructor() {
    classes(() =>
      mgnpDialogVariants({
        variant: this.variant(),
        mode: this.mode(),
        position: this.drawerPosition(),
      })
    );
  }
}
