import { MgButton } from '@mgremy/ng-primitives/button';
import {
  MgDialog,
  MgDialogDescription,
  MgDialogOverlay,
  MgDialogOverlayConfig,
  MgDialogTitle,
  MgDialogTrigger,
} from '@mgremy/ng-primitives/dialog';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgDialogOverlay';

@Component({
  imports: [MgButton, MgDialogTrigger, MgDialog, MgDialogDescription, MgDialogOverlay, MgDialogTitle],
  template: `
    <button mgButton [mgDialogTrigger]="dialog">Launch Dialog</button>

    <ng-template #dialog let-close="close">
      <div mgDialogOverlay [variant]="variant()" [mode]="mode()" [drawerPosition]="drawerPosition()">
        <div mgDialog>
          <h1 mgDialogTitle>Publish this article?</h1>
          <p mgDialogDescription>Are you sure you want to publish this article? This action is irreversible.</p>
          <div class="flex gap-2 justify-end items-center mt-4">
            <button (click)="close()" mgButton variant="danger">Cancel</button>
            <button (click)="close()" mgButton variant="ghost">Confirm</button>
          </div>
        </div>
      </div>
    </ng-template>
  `,
  providers: [],
  host: {
    class: 'flex! flex-wrap gap-4 items-center',
  },
})
export default class Dialog {
  readonly variant = input<MgDialogOverlayConfig['variant']>('default');
  readonly mode = input<MgDialogOverlayConfig['mode']>('modal');
  readonly drawerPosition = input<MgDialogOverlayConfig['position']>('end');
}
