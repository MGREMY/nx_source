import { MgButton } from '@mgremy/ng-primitives/button';
import { MgnpToast } from '@mgremy/ng-primitives/toast';

import { Component, inject, TemplateRef } from '@angular/core';
import { NgpToastManager } from 'ng-primitives/toast';

@Component({
  imports: [MgButton, MgnpToast],
  template: `
    <button mgButton (click)="show(toast)">Show toast</button>

    <ng-template #toast let-dismiss="dismiss">
      <div mgnpToast>
        <div class="flex flex-col gap-1">
          <p class="text-lg font-semibold text-black dark:text-white">This is a toast message</p>
          <p class="text-black/50 dark:text-white/50">It will disappear in 3 seconds</p>
        </div>
        <button (click)="dismiss()" mgButton variant="ghost">Dismiss</button>
      </div>
    </ng-template>
  `,
})
export default class Toast {
  private readonly ngpToastManager = inject(NgpToastManager);

  show(toast: TemplateRef<void>): void {
    this.ngpToastManager.show(toast, { placement: 'bottom-end' });
  }
}
