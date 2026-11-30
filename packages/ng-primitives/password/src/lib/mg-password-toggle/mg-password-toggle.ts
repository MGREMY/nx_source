import { passwordToggle } from '@mgremy/styles';
import {
  injectPasswordToggleState,
  NgpPasswordToggle,
  providePasswordToggleState,
} from 'ng-primitives/password';

import { computed, Directive } from '@angular/core';

export type MgPasswordToggleCva = Record<never, never>;

@Directive({
  selector: '[mgPasswordToggle]',
  providers: [providePasswordToggleState()],
  host: {
    'data-mg-slot': 'password-toggle',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPasswordToggle,
      inputs: [
        'ngpPasswordToggleShowLabel:mgPasswordToggleShowLabel',
        'ngpPasswordToggleHideLabel:mgPasswordToggleHideLabel',
        'ngpPasswordToggleShownAnnouncement:mgPasswordToggleShownAnnouncement',
        'ngpPasswordToggleHiddenAnnouncement:mgPasswordToggleHiddenAnnouncement',
      ],
    },
  ],
  exportAs: 'mgPasswordToggle',
})
export class MgPasswordToggle {
  readonly state = injectPasswordToggleState();

  protected readonly classes = computed(() => passwordToggle());
}
