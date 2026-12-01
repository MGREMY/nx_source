import { ComponentGroup, loadMetadata } from '../data/metadata';

import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
} from '@angular/core';

/** API of a component group (`<app-metadata name="button">` in the markdown): its directives, inputs and outputs */
@Component({
  selector: 'app-metadata',
  template: `
    @for (directive of metadata()?.directives; track directive.name) {
      <h3
        class="mt-10 mb-2 text-lg font-semibold first:mt-0"
        [id]="'api-' + directive.name">
        {{ directive.name }}
      </h3>

      @if (directive.description) {
        <p class="mb-3 text-sm text-black/70 dark:text-white/70">{{ directive.description }}</p>
      }

      <div class="mb-4 overflow-x-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15">
        <table class="w-full text-left text-sm">
          <thead class="bg-black/3 text-xs text-black/60 dark:bg-white/5 dark:text-white/60">
            <tr>
              <th class="w-1/3 px-3 py-2 font-medium">Selector</th>
              <th class="w-1/3 px-3 py-2 font-medium">Export as</th>
              <th class="w-1/3 px-3 py-2 font-medium">Slot</th>
            </tr>
          </thead>
          <tbody>
            <tr class="align-top">
              <td class="px-3 py-2">
                <code>{{ directive.selector }}</code>
              </td>
              <td class="px-3 py-2">
                <code>{{ directive.exportAs || '-' }}</code>
              </td>
              <td class="px-3 py-2">
                @if (directive.slot) {
                  <code>{{ directive.slot }}</code>
                } @else {
                  <code>-</code>
                }
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      @if (directive.inputs.length > 0) {
        <div class="mb-4 overflow-x-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15">
          <table class="w-full text-left text-sm">
            <thead class="bg-black/3 text-xs text-black/60 dark:bg-white/5 dark:text-white/60">
              <tr>
                <th class="px-3 py-2 font-medium">Input</th>
                <th class="px-3 py-2 font-medium">Type</th>
                <th class="px-3 py-2 font-medium">Default</th>
                <th class="px-3 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-black/10 dark:divide-white/15">
              @for (item of directive.inputs; track item.name) {
                <tr class="align-top">
                  <td class="px-3 py-2 whitespace-nowrap">
                    <code>{{ item.name }}</code>
                    @if (item.required) {
                      <span class="ml-1 text-xs text-red-600 dark:text-red-400">required</span>
                    }
                  </td>
                  <td class="px-3 py-2">
                    <code class="text-xs text-black/70 dark:text-white/70">{{
                      item.values ? item.values.join(' | ') : item.type
                    }}</code>
                  </td>
                  <td class="px-3 py-2 whitespace-nowrap">
                    <code class="text-xs">{{ item.defaultValue ?? '-' }}</code>
                  </td>
                  <td class="px-3 py-2 text-black/70 dark:text-white/70">
                    @if (item.deprecated) {
                      <p class="text-amber-700 dark:text-amber-300">
                        Deprecated: {{ item.deprecated }}
                      </p>
                    }
                    <p class="whitespace-pre-line">{{ item.description }}</p>
                    @if (item.forwardedFrom) {
                      <p class="mt-1 text-xs text-black/50 dark:text-white/50">
                        From <code>{{ item.forwardedFrom }}</code>
                      </p>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      @if (directive.outputs.length > 0) {
        <div class="mb-4 overflow-x-auto rounded-lg ring-1 ring-black/10 dark:ring-white/15">
          <table class="w-full text-left text-sm">
            <thead class="bg-black/3 text-xs text-black/60 dark:bg-white/5 dark:text-white/60">
              <tr>
                <th class="px-3 py-2 font-medium">Output</th>
                <th class="px-3 py-2 font-medium">Type</th>
                <th class="px-3 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-black/10 dark:divide-white/15">
              @for (item of directive.outputs; track item.name) {
                <tr class="align-top">
                  <td class="px-3 py-2 whitespace-nowrap">
                    <code>{{ item.name }}</code>
                  </td>
                  <td class="px-3 py-2">
                    <code class="text-xs text-black/70 dark:text-white/70">{{ item.type }}</code>
                  </td>
                  <td class="px-3 py-2 text-black/70 dark:text-white/70">
                    <p class="whitespace-pre-line">{{ item.description }}</p>
                    @if (item.forwardedFrom) {
                      <p class="mt-1 text-xs text-black/50 dark:text-white/50">
                        From <code>{{ item.forwardedFrom }}</code>
                      </p>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'not-prose block text-black dark:text-white' },
})
export class AppMetadata {
  private readonly _elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly _injector = inject(Injector);

  readonly name = input.required<string>();

  protected readonly metadata = signal<ComponentGroup | undefined>(undefined);

  constructor() {
    effect(async () => {
      this.metadata.set(await loadMetadata(this.name()));

      // The headings of the directives are added to "On this page"
      afterNextRender(
        () =>
          this._elementRef.nativeElement.dispatchEvent(
            new CustomEvent('metadatasLoaded', { bubbles: true })
          ),
        { injector: this._injector }
      );
    });
  }
}
