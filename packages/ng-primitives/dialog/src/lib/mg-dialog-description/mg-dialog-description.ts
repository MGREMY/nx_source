import { MgDialogOverlay } from '../mg-dialog-overlay/mg-dialog-overlay';

import { dialogDescription } from '@mgremy/styles';
import {
  injectDialogDescriptionState,
  NgpDialogDescription,
  provideDialogDescriptionState,
} from 'ng-primitives/dialog';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDialogDescription]',
  providers: [provideDialogDescriptionState()],
  host: {
    'data-mg-slot': 'dialog-description',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDialogDescription],
  exportAs: 'mgDialogDescription',
})
export class MgDialogDescription {
  private readonly _overlay = inject(MgDialogOverlay);
  readonly state = injectDialogDescriptionState();

  /** Variant of the overlay: the part follows it */
  readonly variant = this._overlay.variant;
  readonly mode = this._overlay.mode;
  readonly drawerPosition = this._overlay.drawerPosition;

  protected readonly classes = computed(() =>
    dialogDescription({
      variant: this.variant(),
      mode: this.mode(),
      position: this.drawerPosition(),
    })
  );
}
