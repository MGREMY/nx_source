import { ChangeDetectionStrategy, Component } from '@angular/core';

interface PaletteColor {
  variant: string;
  color: string;
  /** Classes written in full, so that Tailwind generates them */
  shades: { shade: string; class: string }[];
}

/** Colors of the variants of @mgremy/styles, with the shades the recipes use (`<app-palette>` in the markdown) */
@Component({
  selector: 'app-palette',
  template: `
    <div class="overflow-x-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15">
      <table class="w-full text-left text-sm">
        <thead class="bg-black/3 text-xs text-black/60 dark:bg-white/5 dark:text-white/60">
          <tr>
            <th class="px-3 py-2 font-medium">Variant</th>
            <th class="px-3 py-2 font-medium">Color</th>
            <th class="px-3 py-2 font-medium">Shades</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-black/10 dark:divide-white/15">
          @for (color of colors; track color.variant) {
            <tr>
              <td class="px-3 py-2">
                <code>{{ color.variant }}</code>
              </td>
              <td class="px-3 py-2">
                <code>{{ color.color }}</code>
              </td>
              <td class="px-3 py-2">
                <div class="flex flex-wrap gap-2">
                  @for (shade of color.shades; track shade.shade) {
                    <div class="flex flex-col items-center gap-1">
                      <span
                        class="size-8 rounded-md ring-1 ring-black/10 ring-inset dark:ring-white/15"
                        [class]="shade.class"></span>
                      <span class="font-mono text-xs text-black/60 dark:text-white/60">{{
                        shade.shade
                      }}</span>
                    </div>
                  }
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'not-prose block text-black dark:text-white' },
})
export class AppPalette {
  protected readonly colors: PaletteColor[] = [
    {
      variant: 'default',
      color: 'neutral',
      shades: [
        { shade: '100', class: 'bg-neutral-100' },
        { shade: '200', class: 'bg-neutral-200' },
        { shade: '400', class: 'bg-neutral-400' },
        { shade: '500', class: 'bg-neutral-500' },
        { shade: '800', class: 'bg-neutral-800' },
        { shade: '900', class: 'bg-neutral-900' },
      ],
    },
    {
      variant: 'primary',
      color: 'sky',
      shades: [
        { shade: '300', class: 'bg-sky-300' },
        { shade: '500', class: 'bg-sky-500' },
        { shade: '700', class: 'bg-sky-700' },
      ],
    },
    {
      variant: 'accent',
      color: 'emerald',
      shades: [
        { shade: '300', class: 'bg-emerald-300' },
        { shade: '500', class: 'bg-emerald-500' },
        { shade: '700', class: 'bg-emerald-700' },
      ],
    },
    {
      variant: 'info',
      color: 'blue',
      shades: [
        { shade: '300', class: 'bg-blue-300' },
        { shade: '500', class: 'bg-blue-500' },
        { shade: '700', class: 'bg-blue-700' },
      ],
    },
    {
      variant: 'success',
      color: 'green',
      shades: [
        { shade: '300', class: 'bg-green-300' },
        { shade: '500', class: 'bg-green-500' },
        { shade: '700', class: 'bg-green-700' },
      ],
    },
    {
      variant: 'warning',
      color: 'yellow',
      shades: [
        { shade: '300', class: 'bg-yellow-300' },
        { shade: '500', class: 'bg-yellow-500' },
        { shade: '700', class: 'bg-yellow-700' },
      ],
    },
    {
      variant: 'danger',
      color: 'red',
      shades: [
        { shade: '300', class: 'bg-red-300' },
        { shade: '500', class: 'bg-red-500' },
        { shade: '700', class: 'bg-red-700' },
      ],
    },
  ];
}
