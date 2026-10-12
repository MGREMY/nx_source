import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectDialogDescriptionState,
  NgpDialogDescription,
  provideDialogDescriptionState,
} from 'ng-primitives/dialog';

export type MgnpDialogDescriptionCva = MgnpDialogOverlayCva;

export const [
  mgnpDialogDescriptionVariants,
  provideMgnpDialogDescriptionConfig,
  injectMgnpDialogDescriptionConfig,
] = createMgnpComponent<MgnpDialogDescriptionCva>('dialog-description', {
  variant: 'default',
  mode: 'modal',
  position: 'end',
});

@Directive({
  selector: '[mgnpDialogDescription]',
  providers: [provideDialogDescriptionState()],
  hostDirectives: [
    {
      directive: NgpDialogDescription,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDialogDescription',
})
export class MgnpDialogDescription {
  private readonly _overlay = inject(MgnpDialogOverlay);

  public readonly config = injectMgnpDialogDescriptionConfig();
  public readonly state = injectDialogDescriptionState();

  public constructor() {
    classes(() =>
      mgnpDialogDescriptionVariants({
        variant: this._overlay.variant(),
        mode: this._overlay.mode(),
        position: this._overlay.drawerPosition(),
      })
    );
  }
}
