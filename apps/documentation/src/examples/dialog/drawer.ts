import { MgButton } from '@mgremy/ng-primitives/button';
import {
  MgDialog,
  MgDialogDescription,
  MgDialogOverlay,
  MgDialogTitle,
  MgDialogTrigger,
} from '@mgremy/ng-primitives/dialog';

import { Component } from '@angular/core';

@Component({
  imports: [MgButton, MgDialog, MgDialogDescription, MgDialogOverlay, MgDialogTitle, MgDialogTrigger],
  template: `
    <button mgButton [mgDialogTrigger]="drawer">Launch Drawer</button>

    <ng-template #drawer let-close="close">
      <div mgDialogOverlay mode="drawer">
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
export default class DrawerExample {}
