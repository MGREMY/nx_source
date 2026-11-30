import { MgDialogOverlay } from '../mg-dialog-overlay/mg-dialog-overlay';

import { dialogTitle } from '@mgremy/styles';
import {
  injectDialogTitleState,
  NgpDialogTitle,
  provideDialogTitleState,
} from 'ng-primitives/dialog';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDialogTitle]',
  providers: [provideDialogTitleState()],
  host: {
    'data-mg-slot': 'dialog-title',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDialogTitle],
  exportAs: 'mgDialogTitle',
})
export class MgDialogTitle {
  private readonly _overlay = inject(MgDialogOverlay);
  readonly state = injectDialogTitleState();

  /** Variant of the overlay: the part follows it */
  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  protected readonly classes = computed(() =>
    dialogTitle({
      variant: this.variant(),
      mode: this.mode(),
      position: this.drawerPosition(),
    })
  );
}
