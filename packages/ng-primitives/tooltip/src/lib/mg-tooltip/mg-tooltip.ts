import { tooltip } from '@mgremy/styles';
import { injectTooltipState, NgpTooltip, provideTooltipState } from 'ng-primitives/tooltip';

import { computed, Directive } from '@angular/core';

@Directive({
  selector: '[mgTooltip]',
  providers: [provideTooltipState()],
  host: {
    'data-mg-slot': 'tooltip',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpTooltip],
  exportAs: 'mgTooltip',
})
export class MgTooltip {
  readonly state = injectTooltipState();

  protected readonly classes = computed(() => tooltip());
}
