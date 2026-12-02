import { createMgConfig } from '@mgremy/ng-primitives';
import {
  dialogOverlay,
  type DialogOverlayMode,
  type DialogOverlayPosition,
  type DialogOverlayVariant,
} from '@mgremy/styles';
import {
  injectDialogOverlayState,
  NgpDialogOverlay,
  provideDialogOverlayState,
} from 'ng-primitives/dialog';

import { computed, Directive, input } from '@angular/core';

export type MgDialogOverlayConfig = {
  variant: DialogOverlayVariant;
  mode: DialogOverlayMode;
  position: DialogOverlayPosition;
};

export const [provideMgDialogOverlayConfig, injectMgDialogOverlayConfig] =
  createMgConfig<MgDialogOverlayConfig>('dialog-overlay', {
    variant: 'default',
    mode: 'modal',
    position: 'end',
  });

@Directive({
  selector: '[mgDialogOverlay]',
  providers: [provideDialogOverlayState()],
  host: {
    'data-mg-slot': 'dialog-overlay',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpDialogOverlay,
      inputs: ['ngpDialogOverlayCloseOnClick:mgDialogOverlayCloseOnClick'],
    },
  ],
  exportAs: 'mgDialogOverlay',
})
export class MgDialogOverlay {
  readonly config = injectMgDialogOverlayConfig();
  readonly state = injectDialogOverlayState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<DialogOverlayVariant>(this.config.variant);
  /**
   * Display mode: a centered modal, or a drawer on a side of the screen.
   * @default 'modal'
   */
  readonly mode = input<DialogOverlayMode>(this.config.mode);
  /**
   * Side of the screen the drawer opens from, in `drawer` mode.
   * @default 'end'
   */
  readonly drawerPosition = input<DialogOverlayPosition>(this.config.position);

  protected readonly classes = computed(() =>
    dialogOverlay({
      variant: this.variant(),
      mode: this.mode(),
      position: this.drawerPosition(),
    })
  );
}
