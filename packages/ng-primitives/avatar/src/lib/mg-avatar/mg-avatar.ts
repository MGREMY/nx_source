import { createMgConfig } from '@mgremy/ng-primitives';
import { avatar, type AvatarVariant } from '@mgremy/styles';
import { injectAvatarState, NgpAvatar, provideAvatarState } from 'ng-primitives/avatar';

import { computed, Directive, input } from '@angular/core';

export type MgAvatarConfig = {
  variant: AvatarVariant;
};

export const [provideMgAvatarConfig, injectMgAvatarConfig] = createMgConfig<MgAvatarConfig>(
  'avatar',
  { variant: 'default' }
);

@Directive({
  selector: '[mgAvatar]',
  providers: [provideAvatarState()],
  host: {
    'data-mg-slot': 'avatar',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpAvatar],
  exportAs: 'mgAvatar',
})
export class MgAvatar {
  readonly config = injectMgAvatarConfig();
  readonly state = injectAvatarState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<AvatarVariant>(this.config.variant);

  protected readonly classes = computed(() => avatar({ variant: this.variant() }));
}
