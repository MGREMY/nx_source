import { MgLoader } from '@mgremy/ng-primitives-extended/loader';
import { MgButton } from '@mgremy/ng-primitives/button';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroArrowPath } from '@ng-icons/heroicons/outline';

import { NgClass, NgComponentOutlet, TitleCasePipe } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  signal,
  Type,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { codeToHtml } from 'shiki';

@Component({
  selector: 'app-example',
  imports: [NgComponentOutlet, NgClass, NgIcon, MgButton],
  template: `
    <div class="flex flex-col">
      <div class="flex items-center justify-between gap-x-2">
        <div class="flex items-center gap-x-2">
          <!-- Preview/Source Toggle -->
          <div
            class="rounded-lg border border-black/10 bg-black/5 p-0.5 leading-6 transition-colors dark:border-white/15 dark:bg-white/10">
            <button
              class="w-16 rounded-md border-black/10 px-2 py-1.5 text-xs font-medium outline-hidden transition-colors hover:cursor-pointer dark:border-white/15"
              [ngClass]="{
                'border bg-white text-black shadow-xs dark:bg-black dark:text-white':
                  mode() === 'preview',
                'text-black/75 hover:text-black dark:text-white/75 dark:hover:text-white':
                  mode() !== 'preview',
              }"
              (click)="mode.set('preview')">
              Preview
            </button>
            <button
              class="w-16 rounded-md border-black/10 px-2 py-1.5 text-xs font-medium outline-hidden transition-colors hover:cursor-pointer dark:border-white/15"
              [ngClass]="{
                'border bg-white text-black shadow-xs dark:bg-black dark:text-white':
                  mode() === 'source',
                'text-black/75 hover:text-black dark:text-white/75 dark:hover:text-white':
                  mode() !== 'source',
              }"
              (click)="mode.set('source')">
              Source
            </button>
          </div>
        </div>

        <div class="flex gap-x-2">
          <button
            mgButton
            size="lg"
            (click)="reload()"
            class="flex items-center">
            <span class="sr-only">reload</span>
            <ng-icon name="heroArrowPath" />
          </button>
        </div>
      </div>

      <div class="mt-2 w-full flex-1">
        @if (mode() === 'preview') {
          <div
            class="not-prose flex h-full min-h-70 w-full items-center justify-center rounded-xl border border-black/10 bg-white p-8 text-black transition-colors *:contents dark:border-white/15 dark:bg-black dark:text-white">
            <ng-container [ngComponentOutlet]="preview()" />
          </div>
        }

        <div
          class="rounded-xl"
          [hidden]="mode() !== 'source'">
          <div
            class="h-fit *:mt-0"
            [innerHTML]="code()"></div>
        </div>
      </div>
    </div>
  `,
  providers: [provideIcons({ heroArrowPath })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppExample {
  readonly code = model.required<SafeHtml | string>();
  readonly preview = model.required<Type<unknown> | null>();

  readonly mode = signal<'preview' | 'source'>('preview');

  protected reload(): void {
    const preview = this.preview();
    const code = this.code();

    this.preview.set(null);
    this.code.set('');

    setTimeout(() => {
      this.preview.set(preview);
      this.code.set(code);
    }, 0);
  }
}

@Component({
  selector: 'app-examples',
  imports: [AppExample, MgLoader, TitleCasePipe],
  template: `
    @if (isLoading()) {
      <div class="flex items-center justify-center">
        <mg-loader />
      </div>
    } @else {
      @if (items().length > 0) {
        <h2 id="examples">Examples</h2>
        @for (item of items(); track $index) {
          <h3 [id]="'example-' + item.name">
            {{ item.name | titlecase }}
          </h3>
          <app-example
            [code]="item.code"
            [preview]="item.preview" />
        }
      }
    }
  `,
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppExamples {
  private readonly _elementRef = inject(ElementRef<HTMLElement>);
  private readonly _injector = inject(Injector);
  private readonly _sanitizer = inject(DomSanitizer);

  private readonly _previews = import.meta.glob('../../examples/**/*.ts', {
    import: 'default',
    eager: false,
  });
  private readonly _sources = import.meta.glob('../../examples/**/*.ts', {
    import: 'default',
    query: '?raw',
    eager: false,
  });

  readonly name = input.required<string>();

  readonly isLoading = signal(false);
  readonly items = signal<
    {
      preview: Type<unknown> | null;
      code: SafeHtml | string;
      name: string;
    }[]
  >([]);

  constructor() {
    effect(async () => {
      const name = this.name();
      if (!name) return;

      await this._load(name);
    });
  }

  private async _load(name: string): Promise<void> {
    this.isLoading.set(true);

    const expectedFilePath = `../../examples/${name}/`;
    const previews = Object.entries(this._previews).filter((x) =>
      x[0].startsWith(expectedFilePath)
    );
    const sources = Object.entries(this._sources).filter((x) => x[0].startsWith(expectedFilePath));

    if (previews.length === 0 || previews.length != sources.length) {
      this.isLoading.set(false);
      return;
    }

    // Map 2 arrays with same key to 1 array with the key, value from x and value from y
    const array = previews.map((x) => ({
      name: x[0],
      preview: x[1](),
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      source: sources.find((y) => y[0] === x[0])![1](),
    }));

    const items: { preview: Type<unknown> | null; code: SafeHtml | string; name: string }[] = [];

    for (const item of array) {
      const p = (await item.preview) as Type<unknown>;
      const s = await codeToHtml((await item.source).trim(), {
        lang: 'angular-ts',
        themes: {
          light: 'material-theme-lighter',
          dark: 'material-theme-darker',
        },
      }).then(this._sanitizer.bypassSecurityTrustHtml);

      const name = item.name.replace(expectedFilePath, '').replace('.ts', '').replace('-', ' ');

      items.push({ preview: p, code: s, name });
    }

    this.items.set(items);
    this.isLoading.set(false);

    afterNextRender(
      () => {
        this._elementRef.nativeElement.dispatchEvent(
          new CustomEvent('examplesLoaded', { bubbles: true })
        );
      },
      { injector: this._injector }
    );
  }
}
