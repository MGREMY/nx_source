import { MgAvatar, MgAvatarConfig, MgAvatarFallback, MgAvatarImage } from '@mgremy/ng-primitives/avatar';

import { Component } from '@angular/core';

@Component({
  imports: [MgAvatar, MgAvatarFallback, MgAvatarImage],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variant; track $index) {
        <span>{{ variant }}</span>
        <span mgAvatar [variant]="variant">
          <img mgAvatarImage alt="John Doe" src="https://cdn.jsdelivr.net/gh/alohe/memojis/png/memo_1.png" />
          <span mgAvatarFallback>JD</span>
        </span>

        <div class="inline-flex items-center *:not-first:-ml-4">
          @for (count of _count; track $index) {
            <span mgAvatar [variant]="variant">
              <img
                mgAvatarImage
                alt="John Doe"
                [src]="'https://cdn.jsdelivr.net/gh/alohe/memojis/png/memo_' + count + '.png'" />
              <span mgAvatarFallback>JD</span>
            </span>
          }
        </div>
      }
    </div>
  `,
})
export default class Avatar {
  readonly _count = Array.from({ length: 5 }, (_, i) => i++);
  readonly _variant = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgAvatarConfig['variant'][];
}
