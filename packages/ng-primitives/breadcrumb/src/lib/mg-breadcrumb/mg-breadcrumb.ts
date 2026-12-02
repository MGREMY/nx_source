import { createMgConfig } from '@mgremy/ng-primitives';
import { breadcrumb, type BreadcrumbVariant } from '@mgremy/styles';
import {
  injectBreadcrumbsState,
  NgpBreadcrumbs,
  provideBreadcrumbsState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, input } from '@angular/core';

export type MgBreadcrumbConfig = {
  variant: BreadcrumbVariant;
};

export const [provideMgBreadcrumbConfig, injectMgBreadcrumbConfig] =
  createMgConfig<MgBreadcrumbConfig>('breadcrumb', { variant: 'default' });

@Directive({
  selector: '[mgBreadcrumb]',
  providers: [provideBreadcrumbsState()],
  host: {
    'data-mg-slot': 'breadcrumb',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbs],
  exportAs: 'mgBreadcrumb',
})
export class MgBreadcrumb {
  readonly config = injectMgBreadcrumbConfig();
  readonly state = injectBreadcrumbsState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<BreadcrumbVariant>(this.config.variant);

  protected readonly classes = computed(() => breadcrumb({ variant: this.variant() }));
}
