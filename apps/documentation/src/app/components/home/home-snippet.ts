import { MgButton } from '@mgremy/ng-primitives/button';

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

const VARIANTS = [
  'primary',
  'default',
  'ghost',
  'accent',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const SIZES = ['md', 'lg', 'sm'] as const;

/**
 * Hero of the home page: a line of template whose values can be clicked, next to the button it renders. It shows the
 * whole idea of the library: a directive on a native element.
 */
@Component({
  selector: 'app-home-snippet',
  imports: [MgButton],
  template: `
    <div
      class="flex w-full items-center overflow-x-auto px-5 py-6 font-mono text-sm sm:px-8 sm:text-lg">
      <!--
        Angular removes the whitespace between elements: the spaces of the line are written as &ngsp;. On small screens,
        the line breaks into one attribute per line, as Prettier formats the templates.
      -->
      <code class="whitespace-nowrap"
        ><span class="text-ink/45">&lt;</span>button<span class="max-sm:block max-sm:pl-[2ch]"
          >&ngsp;<span class="text-ink/70">mgButton</span></span
        ><span class="max-sm:block max-sm:pl-[2ch]"
          >&ngsp;<span class="text-ink/70">variant</span>=<span class="text-ink/45">"</span
          ><button
            class="cursor-pointer rounded-sm bg-ink/8 px-1 underline decoration-ink/30 decoration-dotted underline-offset-4 hover:bg-ink/15 focus-visible:outline-2 focus-visible:outline-ink"
            type="button"
            [attr.aria-label]="'Variant: ' + variant() + '. Change it'"
            (click)="next('variant')">
            {{ variant() }}</button
          ><span class="text-ink/45">"</span></span
        ><span class="max-sm:block max-sm:pl-[2ch]"
          >&ngsp;<span class="text-ink/70">size</span>=<span class="text-ink/45">"</span
          ><button
            class="cursor-pointer rounded-sm bg-ink/8 px-1 underline decoration-ink/30 decoration-dotted underline-offset-4 hover:bg-ink/15 focus-visible:outline-2 focus-visible:outline-ink"
            type="button"
            [attr.aria-label]="'Size: ' + size() + '. Change it'"
            (click)="next('size')">
            {{ size() }}</button
          ><span class="text-ink/45">"&gt;</span></span
        ><span class="max-sm:block max-sm:pl-[2ch]">Save</span
        ><span class="max-sm:block"><span class="text-ink/45">&lt;/button&gt;</span></span>
      </code>
    </div>

    <div
      class="flex min-h-28 items-center justify-center border-t border-line px-10 py-6 md:border-t-0 md:border-l">
      <button
        mgButton
        [variant]="variant()"
        [size]="size()">
        Save
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex flex-col overflow-hidden rounded-xl bg-surface ring-1 ring-line md:flex-row',
  },
})
export class HomeSnippet {
  private readonly _variantIndex = signal(0);
  private readonly _sizeIndex = signal(0);

  protected readonly variant = computed(() => VARIANTS[this._variantIndex()]);
  protected readonly size = computed(() => SIZES[this._sizeIndex()]);

  protected next(value: 'variant' | 'size'): void {
    if (value === 'variant') {
      this._variantIndex.update((index) => (index + 1) % VARIANTS.length);
    } else {
      this._sizeIndex.update((index) => (index + 1) % SIZES.length);
    }
  }
}
