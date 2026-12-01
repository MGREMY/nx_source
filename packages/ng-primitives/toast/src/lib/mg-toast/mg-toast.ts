import { createMgConfig } from '@mgremy/ng-primitives';
import { toast, type ToastVariant } from '@mgremy/styles';
import { NgpToast } from 'ng-primitives/toast';

import { computed, Directive, input } from '@angular/core';

export type MgToastConfig = {
  variant: ToastVariant;
};

export const [provideMgToastConfig, injectMgToastConfig] = createMgConfig<MgToastConfig>('toast', {
  variant: 'default',
});

@Directive({
  selector: '[mgToast]',
  host: {
    'data-mg-slot': 'toast',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpToast],
  exportAs: 'mgToast',
})
export class MgToast {
  readonly config = injectMgToastConfig();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<ToastVariant>(this.config.variant);

  protected readonly classes = computed(() => toast({ variant: this.variant() }));
}
