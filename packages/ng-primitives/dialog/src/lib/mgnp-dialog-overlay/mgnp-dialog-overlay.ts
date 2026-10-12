import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, input } from '@angular/core';
import {
  injectDialogOverlayState,
  NgpDialogOverlay,
  provideDialogOverlayState,
} from 'ng-primitives/dialog';

export type MgnpDialogOverlayCva = {
  variant: 'default';
  mode: 'modal' | 'drawer';
  position: 'start' | 'end';
};

export const [
  mgnpDialogOverlayVariants,
  provideMgnpDialogOverlayConfig,
  injectMgnpDialogOverlayConfig,
] = createMgnpComponent<MgnpDialogOverlayCva>('dialog-overlay', {
  variant: 'default',
  mode: 'modal',
  position: 'end',
});

@Directive({
  selector: '[mgnpDialogOverlay]',
  providers: [provideDialogOverlayState()],
  hostDirectives: [
    {
      directive: NgpDialogOverlay,
      inputs: ['ngpDialogOverlayCloseOnClick:mgnpDialogOverlayCloseOnClick'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDialogOverlay',
})
export class MgnpDialogOverlay {
  public readonly config = injectMgnpDialogOverlayConfig();
  public readonly state = injectDialogOverlayState();

  public readonly variant = input<MgnpDialogOverlayCva['variant']>(this.config.variant);
  public readonly mode = input<MgnpDialogOverlayCva['mode']>(this.config.mode);
  public readonly drawerPosition = input<MgnpDialogOverlayCva['position']>(this.config.position);

  public constructor() {
    classes(() =>
      mgnpDialogOverlayVariants({
        variant: this.variant(),
        mode: this.mode(),
        position: this.drawerPosition(),
      })
    );
  }
}
