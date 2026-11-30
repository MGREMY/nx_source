import { MgnpAvatar, MgnpAvatarCva } from '../mgnp-avatar/mgnp-avatar';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectAvatarImageState,
  NgpAvatarImage,
  provideAvatarImageState,
} from 'ng-primitives/avatar';

import { Directive, inject } from '@angular/core';

export type MgnpAvatarImageCva = MgnpAvatarCva;

export const [mgnpAvatarImageVariants, provideMgnpAvatarImageConfig, injectMgnpAvatarImageConfig] =
  createMgnpComponent<MgnpAvatarImageCva>('avatar-image', { variant: 'default' });

@Directive({
  selector: '[mgnpAvatarImage]',
  providers: [provideAvatarImageState()],
  hostDirectives: [
    {
      directive: NgpAvatarImage,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpAvatarImage',
})
export class MgnpAvatarImage {
  private readonly _avatar = inject(MgnpAvatar);

  readonly config = injectMgnpAvatarImageConfig();
  readonly state = injectAvatarImageState();

  readonly variant = this._avatar.variant;

  constructor() {
    classes(() => mgnpAvatarImageVariants({ variant: this.variant() }));
  }
}
