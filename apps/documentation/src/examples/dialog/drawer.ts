import { MgButton } from '@mgremy/ng-primitives/button';
import {
  MgnpDialog,
  MgnpDialogDescription,
  MgnpDialogOverlay,
  MgnpDialogTitle,
  MgnpDialogTrigger,
} from '@mgremy/ng-primitives/dialog';

import { Component } from '@angular/core';

@Component({
  imports: [MgButton, MgnpDialog, MgnpDialogDescription, MgnpDialogOverlay, MgnpDialogTitle, MgnpDialogTrigger],
  template: `
    <button mgButton [mgnpDialogTrigger]="drawer">Launch Drawer</button>

    <ng-template #drawer let-close="close">
      <div mgnpDialogOverlay mode="drawer">
        <div mgnpDialog>
          <h1 mgnpDialogTitle>Publish this article?</h1>
          <p mgnpDialogDescription>Are you sure you want to publish this article? This action is irreversible.</p>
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
