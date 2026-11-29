import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive } from '@angular/core';
import {
  injectPasswordToggleState,
  NgpPasswordToggle,
  providePasswordToggleState,
} from 'ng-primitives/password';

export type MgnpPasswordToggleCva = Record<never, never>;

export const [
  mgnpPasswordToggleVariants,
  provideMgnpPasswordToggleConfig,
  injectMgnpPasswordToggleConfig,
] = createMgnpComponent<MgnpPasswordToggleCva>('password-toggle', {});

@Directive({
  selector: '[mgnpPasswordToggle]',
  providers: [providePasswordToggleState()],
  hostDirectives: [
    {
      directive: NgpPasswordToggle,
      inputs: [
        'ngpPasswordToggleShowLabel:mgnpPasswordToggleShowLabel',
        'ngpPasswordToggleHideLabel:mgnpPasswordToggleHideLabel',
        'ngpPasswordToggleShownAnnouncement:mgnpPasswordToggleShownAnnouncement',
        'ngpPasswordToggleHiddenAnnouncement:mgnpPasswordToggleHiddenAnnouncement',
      ],
    },
  ],
  exportAs: 'mgnpPasswordToggle',
})
export class MgnpPasswordToggle {
  readonly state = injectPasswordToggleState();

  constructor() {
    classes(() => mgnpPasswordToggleVariants());
  }
}
