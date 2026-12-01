import { MgAvatar, MgAvatarConfig, MgAvatarFallback, MgAvatarImage } from '@mgremy/ng-primitives/avatar';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgAvatar';

@Component({
  imports: [MgAvatar, MgAvatarFallback, MgAvatarImage],
  template: `
    <span mgAvatar [variant]="variant()">
      <img mgAvatarImage alt="John Doe" src="https://cdn.jsdelivr.net/gh/alohe/memojis/png/memo_1.png" />
      <span mgAvatarFallback>JD</span>
    </span>

    <div class="inline-flex items-center *:not-first:-ml-4">
      @for (count of _count; track $index) {
        <span mgAvatar [variant]="variant()">
          <img
            mgAvatarImage
            alt="John Doe"
            [src]="'https://cdn.jsdelivr.net/gh/alohe/memojis/png/memo_' + count + '.png'" />
          <span mgAvatarFallback>JD</span>
        </span>
      }
    </div>
  `,
})
export default class Avatar {
  readonly _count = Array.from({ length: 5 }, (_, i) => i++);
  readonly variant = input<MgAvatarConfig['variant']>('default');
}
