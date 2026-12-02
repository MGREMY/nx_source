import { MgDialogOverlay } from '../mg-dialog-overlay/mg-dialog-overlay';

import { dialog } from '@mgremy/styles';
import { injectDialogState, NgpDialog, provideDialogState } from 'ng-primitives/dialog';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDialog]',
  providers: [provideDialogState()],
  host: {
    'data-mg-slot': 'dialog',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpDialog,
      inputs: ['ngpDialogRole:mgDialogRole', 'ngpDialogModal:mgDialogModal'],
    },
  ],
  exportAs: 'mgDialog',
})
export class MgDialog {
  private readonly _overlay = inject(MgDialogOverlay);

  readonly state = injectDialogState();

  /** Variant of the overlay: the part follows it */
  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  protected readonly classes = computed(() =>
    dialog({
      variant: this.variant(),
      mode: this.mode(),
      position: this.drawerPosition(),
    })
  );
}
