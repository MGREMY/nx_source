import { MgLoader } from '@mgremy/ng-primitives-extended/loader';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDownMini } from '@ng-icons/heroicons/mini';

import { NgClass } from '@angular/common';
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

type ComponentGroup = {
  name: string;
  package: string;
  project: string;
  directives: {
    name: string;
    type: 'component' | 'directive';
    selector: string;
    exportAs: string;
    host: {
      name: string;
      value: string;
    }[];
    inputs: {
      name: string;
      type: string;
      defaultValue?: string;
      possibleValues?: string[];
      fromHostDirective?: string;
    }[];
    outputs: {
      name: string;
      type?: string;
      fromHostDirective: string;
    }[];
    hostDirectives: {
      directive: string;
      inputs: string[];
      outputs: string[];
    }[];
  }[];
};

@Component({
  selector: 'app-metadata',
  imports: [MgLoader, NgIcon, NgClass],
  template: `
    @if (isLoading()) {
      <mg-loader />
    } @else {
      @let metadata = selectedMetadata();

      @if (metadata) {
        @for (directive of metadata.directives; track $index) {
          <h3
            [id]="'metadata-directive-' + directive.name"
            class="mt-6 ml-2 text-xl font-bold">
            {{ directive.name }}
          </h3>

          @if (directive.hostDirectives.length > 0) {
            @for (hostDirective of directive.hostDirectives; track $index) {
              <h4 class="mt-4 ml-4 text-lg">
                Host directive mapping -
                <span class="font-normal text-black/75 dark:text-white/75">{{
                  hostDirective.directive
                }}</span>
              </h4>

              @if (hostDirective.inputs.length > 0 || hostDirective.outputs.length > 0) {
                <div
                  class="mt-2 rounded-md border border-black/10 *:last:border-b-0 md:ml-8 dark:border-white/15">
                  <div
                    class="grid grid-cols-[1fr] border-b border-b-black/10 bg-black/5 px-4 py-1 sm:grid-cols-[0.5fr_1fr] md:grid-cols-[0.5fr_1fr_1fr] dark:border-b-white/15 dark:bg-white/10">
                    <span class="hidden sm:inline">Type</span>
                    <span>Name</span>
                    <span class="hidden md:inline">Forwarded to</span>
                  </div>

                  @for (input of hostDirective.inputs; track $index) {
                    @let inputSplit = input.split(':');
                    @let rowName =
                      'metadata-directive-' + directive.name + 'inputs-' + inputSplit[1];

                    @let name = inputSplit[1];
                    @let forwardedTo = inputSplit[0];

                    <button
                      (click)="toggleRow(rowName)"
                      class="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center overflow-hidden border-b border-b-black/10 px-4 py-1 text-start sm:grid-cols-[0.5fr_1fr_auto] md:grid-cols-[0.5fr_1fr_1fr_auto] dark:border-b-white/15">
                      <code class="hidden font-semibold sm:inline">Input</code>
                      <code class="text-black/75 dark:text-white/75">{{ name }}</code>
                      <code class="hidden text-black/75 md:inline dark:text-white/75">{{
                        forwardedTo
                      }}</code>
                      <ng-icon
                        class="transition-transform"
                        [ngClass]="{ 'rotate-180': expandedRows().includes(rowName) }"
                        name="heroChevronDownMini" />
                    </button>
                    <div
                      class="bg-black/5 px-4 py-2 dark:bg-white/10"
                      [ngClass]="{
                        hidden: !expandedRows().includes(rowName),
                      }">
                      <dl class="grid grid-cols-[1fr_3fr] gap-2.5 overflow-x-auto text-start">
                        <dt class="font-medium">Type</dt>
                        <dd class="text-black/75 dark:text-white/75">Input</dd>

                        <dt class="font-medium">Name</dt>
                        <dd class="text-black/75 dark:text-white/75">{{ name }}</dd>

                        <dt class="font-medium">Forwarded to</dt>
                        <dd class="text-black/75 dark:text-white/75">{{ forwardedTo }}</dd>
                      </dl>
                    </div>
                  }

                  @for (outputs of hostDirective.outputs; track $index) {
                    @let outputSplit = outputs.split(':');
                    @let rowName =
                      'metadata-directive-' + directive.name + 'outputs-' + outputSplit[1];

                    @let name = outputSplit[1];
                    @let forwardedTo = outputSplit[0];

                    <button
                      (click)="toggleRow(rowName)"
                      class="grid w-full cursor-pointer grid-cols-[1fr_auto] overflow-hidden border-b border-b-black/10 px-4 py-1 text-start sm:grid-cols-[0.5fr_1fr_auto] md:grid-cols-[0.5fr_1fr_1fr_auto] dark:border-b-white/15">
                      <code class="hidden font-semibold sm:inline">Output</code>
                      <code class="text-black/75 dark:text-white/75">{{ name }}</code>
                      <code class="hidden text-black/75 md:inline dark:text-white/75">{{
                        forwardedTo
                      }}</code>
                      <ng-icon
                        class="transition-transform"
                        [ngClass]="{ 'rotate-180': expandedRows().includes(rowName) }"
                        name="heroChevronDownMini" />
                    </button>
                    <div
                      class="bg-black/5 px-4 py-2 dark:bg-white/10"
                      [ngClass]="{
                        hidden: !expandedRows().includes(rowName),
                      }">
                      <dl class="grid grid-cols-[1fr_3fr] gap-2.5 overflow-x-auto text-start">
                        <dt class="font-medium">Type</dt>
                        <dd class="text-black/75 dark:text-white/75">Input</dd>

                        <dt class="font-medium">Name</dt>
                        <dd class="text-black/75 dark:text-white/75">{{ name }}</dd>

                        <dt class="font-medium">Forwarded to</dt>
                        <dd class="text-black/75 dark:text-white/75">{{ forwardedTo }}</dd>
                      </dl>
                    </div>
                  }
                </div>
              }
            }
          }

          @if (
            directive.inputs.length !== 0 && !directive.inputs.every((x) => x.fromHostDirective)
          ) {
            <h4 class="mt-4 ml-4 text-lg font-semibold">Inputs</h4>

            <div
              class="mt-2 rounded-md border border-black/10 *:last:border-b-0 md:ml-8 dark:border-white/15">
              <div
                class="grid grid-cols-[1fr_auto] border-b border-b-black/10 bg-black/5 px-4 py-1 sm:grid-cols-[0.75fr_1fr_auto] md:grid-cols-[0.75fr_1fr_2fr_1fr_auto] dark:border-b-white/15 dark:bg-white/10">
                <span>Name</span>
                <span class="hidden sm:inline">Type</span>
                <span class="hidden md:inline">Possible values</span>
                <span class="hidden md:inline">Default value</span>
              </div>

              @let inputs = directive.inputs.filter((x) => !x.fromHostDirective);

              @for (input of inputs; track $index) {
                @let rowName = 'metadata-directive-inputs-' + input.name;

                @let name = input.name;
                @let type = input.type;
                @let possibleValues = input.possibleValues?.join(' / ') ?? '';
                @let defaultValue = input.defaultValue;

                <button
                  (click)="toggleRow(rowName)"
                  class="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center overflow-hidden border-b border-b-black/10 px-4 py-1 text-start sm:grid-cols-[0.75fr_1fr_auto] md:grid-cols-[0.75fr_1fr_2fr_1fr_auto] dark:border-b-white/15">
                  <code>{{ name }}</code>
                  <code class="hidden text-black/75 sm:inline dark:text-white/75">{{ type }}</code>
                  <code class="hidden font-semibold md:inline">{{ possibleValues }}</code>
                  <code class="hidden text-black/75 md:inline dark:text-white/75">{{
                    input.defaultValue
                  }}</code>
                  <ng-icon
                    class="transition-transform"
                    [ngClass]="{ 'rotate-180': expandedRows().includes(rowName) }"
                    name="heroChevronDownMini" />
                </button>
                <div
                  class="bg-black/5 px-4 py-2 dark:bg-white/10"
                  [ngClass]="{
                    hidden: !expandedRows().includes(rowName),
                  }">
                  <dl class="grid grid-cols-[1fr_3fr] gap-2.5 overflow-x-auto text-start">
                    <dt class="font-medium">Type</dt>
                    <dd class="text-black/75 dark:text-white/75">{{ type }}</dd>

                    <dt class="font-medium">Posssible values</dt>
                    <dd class="font-semibold text-black/75 dark:text-white/75">
                      {{ possibleValues }}
                    </dd>

                    <dt class="font-medium">Default value</dt>
                    <dd class="font-semibold text-black/75 dark:text-white/75">
                      {{ defaultValue }}
                    </dd>
                  </dl>
                </div>
              }
            </div>
          }

          @if (
            directive.outputs.length !== 0 && !directive.outputs.every((x) => x.fromHostDirective)
          ) {
            <h4 class="mt-4 ml-4 text-lg font-semibold">Ouputs</h4>

            <div
              class="mt-2 rounded-md border border-black/10 *:last:border-b-0 md:ml-8 dark:border-white/15">
              <div
                class="grid grid-cols-[1fr_auto] border-b border-b-black/10 bg-black/5 px-2 py-1 sm:grid-cols-[1fr_1fr_auto] dark:border-b-white/15 dark:bg-white/10">
                <span>Name</span>
                <span class="hidden sm:inline">Type</span>
              </div>

              @let outputs = directive.outputs.filter((x) => !x.fromHostDirective);

              @for (output of outputs; track $index) {
                @let rowName = 'metadata-directive-outputs-' + output.name;

                @let name = output.name;
                @let type = output.type;

                <button
                  (click)="toggleRow(rowName)"
                  class="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center overflow-hidden border-b border-b-black/10 px-4 py-1 text-start sm:grid-cols-[1fr_1fr_auto] dark:border-b-white/15">
                  <code>{{ name }}</code>
                  <code class="hidden text-black/75 sm:inline dark:text-white/75">{{ type }}</code>
                  <ng-icon
                    class="transition-transform"
                    [ngClass]="{ 'rotate-180': expandedRows().includes(rowName) }"
                    name="heroChevronDownMini" />
                </button>
                <div
                  class="bg-black/5 px-4 py-2 dark:bg-white/10"
                  [ngClass]="{
                    hidden: !expandedRows().includes(rowName),
                  }">
                  <dl class="grid grid-cols-[1fr_3fr] gap-2.5 overflow-x-auto text-start">
                    <dt class="font-medium">Type</dt>
                    <dd class="text-black/75 dark:text-white/75">{{ type }}</dd>
                  </dl>
                </div>
              }
            </div>
          }

          @if (directive.host && directive.host.length > 0) {
            <h4 class="mt-4 ml-4 text-lg font-semibold">CSS</h4>

            <div
              class="mt-2 rounded-md border border-black/10 *:last:border-b-0 md:ml-8 dark:border-white/15">
              <div
                class="grid grid-cols-[1fr_auto] border-b border-b-black/10 bg-black/5 px-4 py-1 sm:grid-cols-[1fr_1fr_auto] dark:border-b-white/15 dark:bg-white/10">
                <span>Class</span>
                <span class="hidden sm:inline">Custom class</span>
              </div>

              @for (host of directive.host; track $index) {
                @let rowName = 'metadata-directive-css-' + directive.name;

                @if (host.name === 'class') {
                  @let value = host.value.replaceAll("'", '');

                  @let class = value.split(' ').find((x) => !x.includes('-c-'));
                  @let customClass = value.split(' ').find((x) => x.includes('-c-'));

                  <button
                    (click)="toggleRow(rowName)"
                    class="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center overflow-hidden border-b border-b-black/10 px-4 py-1 text-start sm:grid-cols-[1fr_1fr_auto] dark:border-b-white/15">
                    <code class="text-black/75 dark:text-white/75">{{ class }}</code>
                    <code class="hidden text-black/75 sm:inline dark:text-white/75">{{
                      customClass
                    }}</code>
                    <ng-icon
                      class="transition-transform"
                      [ngClass]="{ 'rotate-180': expandedRows().includes(rowName) }"
                      name="heroChevronDownMini" />
                  </button>
                  <div
                    class="bg-black/5 px-4 py-2 dark:bg-white/10"
                    [ngClass]="{
                      hidden: !expandedRows().includes(rowName),
                    }">
                    <dl class="grid grid-cols-[1fr_3fr] gap-2.5 overflow-x-auto text-start">
                      <dt class="font-medium">Class</dt>
                      <dd class="text-black/75 dark:text-white/75">{{ class }}</dd>

                      <dt class="font-medium">Custom class</dt>
                      <dd class="text-black/75 dark:text-white/75">{{ customClass }}</dd>
                    </dl>
                  </div>
                }
              }
            </div>
          }

          @if ($index < metadata.directives.length - 1) {
            <div class="my-8 h-px border-0 bg-black/10 dark:bg-white/15"></div>
          }
        }
      }
    }
  `,
  providers: [provideIcons({ heroChevronDownMini })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'not-prose text-black dark:text-white' },
})
export class AppMetadata {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly injector = inject(Injector);

  private readonly metadatas = import.meta.glob<string>(
    '../../../../../tmp/packages/**/metadata/*.json',
    {
      import: 'default',
      query: '?source',
      eager: false,
    }
  );

  readonly name = input.required<string>();

  readonly isLoading = signal(false);
  readonly selectedMetadata = signal<ComponentGroup | undefined>(undefined);
  readonly expandedRows = signal<string[]>([]);

  constructor() {
    effect(async () => {
      const name = this.name();

      if (!name) return this.selectedMetadata.set(undefined);

      await this.loadMetadata(name);
    });

    afterNextRender(
      () => {
        this.elementRef.nativeElement.dispatchEvent(
          new CustomEvent('metadatasLoaded', { bubbles: true })
        );
      },
      { injector: this.injector }
    );
  }

  toggleRow(name: string): void {
    const exists = this.expandedRows().includes(name);

    if (exists) this.expandedRows.update((r) => r.filter((x) => x !== name));
    else this.expandedRows.update((r) => [...r, name]);
  }

  private async loadMetadata(name: string): Promise<void> {
    this.isLoading.set(true);

    const metadatas = Object.entries(this.metadatas);

    for (const metadata of metadatas) {
      if (metadata[0].endsWith(`${name}.json`)) {
        await metadata[1]()
          .then((x) => JSON.parse(x) as ComponentGroup)
          .then((x) => this.selectedMetadata.set(x))
          .then(() => this.isLoading.set(false));

        return;
      }
    }

    this.isLoading.set(false);
  }
}
