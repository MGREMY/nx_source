import {
  MgnpDialogOverlay,
  MgnpDialogOverlayCva,
} from '../mgnp-dialog-overlay/mgnp-dialog-overlay';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDialogDescriptionState,
  NgpDialogDescription,
  provideDialogDescriptionState,
} from 'ng-primitives/dialog';

import { Directive, inject } from '@angular/core';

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

  readonly config = injectMgnpDialogDescriptionConfig();
  readonly state = injectDialogDescriptionState();

  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  constructor() {
    classes(() =>
      mgnpDialogDescriptionVariants({
        variant: this.variant(),
        mode: this.mode(),
        position: this.drawerPosition(),
      })
    );
  }
}
