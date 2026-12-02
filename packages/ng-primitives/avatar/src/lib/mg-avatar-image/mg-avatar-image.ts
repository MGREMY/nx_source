import { MgAvatar } from '../mg-avatar/mg-avatar';

import { avatarImage } from '@mgremy/styles';
import {
  injectAvatarImageState,
  NgpAvatarImage,
  provideAvatarImageState,
} from 'ng-primitives/avatar';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgAvatarImage]',
  providers: [provideAvatarImageState()],
  host: {
    'data-mg-slot': 'avatar-image',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpAvatarImage],
  exportAs: 'mgAvatarImage',
})
export class MgAvatarImage {
  private readonly _avatar = inject(MgAvatar);
  readonly state = injectAvatarImageState();

  /** Variant of the avatar: the part follows it */
  readonly variant = this._avatar.variant;

  protected readonly classes = computed(() => avatarImage({ variant: this.variant() }));
}
