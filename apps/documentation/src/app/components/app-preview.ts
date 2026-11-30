import { MgnpLoader } from '@mgremy/ng-primitives-extended/loader';
import { MgButton } from '@mgremy/ng-primitives/button';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroArrowPath } from '@ng-icons/heroicons/outline';

import { NgClass, NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  Type,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { codeToHtml } from 'shiki';

@Component({
  selector: 'app-preview',
  imports: [NgComponentOutlet, NgClass, NgIcon, FormsModule, MgnpLoader, MgButton],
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
            @if (isLoading()) {
              <mgnp-loader />
            } @else {
              <ng-container [ngComponentOutlet]="preview()" />
            }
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
export class AppPreview {
  private readonly sanitizer = inject(DomSanitizer);

  private readonly previews = import.meta.glob('../../previews/*.ts', {
    import: 'default',
    eager: false,
  });
  private readonly sources = import.meta.glob('../../previews/*.ts', {
    import: 'default',
    query: '?raw',
    eager: false,
  });

  readonly name = input.required<string>();

  readonly isLoading = signal(false);
  readonly mode = signal<'preview' | 'source'>('preview');
  readonly code = signal<SafeHtml | string>('');
  readonly preview = signal<Type<unknown> | null>(null);

  constructor() {
    effect(async () => {
      const name = this.name();
      if (!name) return;

      await this.load(name);
    });
  }

  private async load(name: string): Promise<void> {
    this.isLoading.set(true);

    const expectedFileName = `../../previews/${name}.ts`;
    const preview = this.previews[expectedFileName]();
    const source = this.sources[expectedFileName]();

    if (!preview || !source) return;

    this.preview.set((await preview) as Type<unknown>);
    this.code.set(
      await codeToHtml((await source).trim(), {
        lang: 'angular-ts',
        themes: {
          light: 'material-theme-lighter',
          dark: 'material-theme-darker',
        },
      }).then(this.sanitizer.bypassSecurityTrustHtml)
    );

    this.isLoading.set(false);
  }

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
