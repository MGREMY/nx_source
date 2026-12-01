import { MgButton } from '@mgremy/ng-primitives/button';
import { MgToast, MgToastConfig } from '@mgremy/ng-primitives/toast';

import { Component, inject, input, TemplateRef } from '@angular/core';
import { NgpToastManager } from 'ng-primitives/toast';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgToast';

@Component({
  imports: [MgButton, MgToast],
  template: `
    <button mgButton (click)="show(toast)">Show toast</button>

    <ng-template #toast let-dismiss="dismiss">
      <div mgToast [variant]="variant()">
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
  readonly variant = input<MgToastConfig['variant']>('default');

  private readonly _ngpToastManager = inject(NgpToastManager);

  show(toast: TemplateRef<void>): void {
    this._ngpToastManager.show(toast, { placement: 'bottom-end' });
  }
}
