import { ComponentInput, initialValue, InputValue, loadMetadata } from '../data/metadata';
import { loadPlayground, loadPlaygroundTemplate } from '../data/playgrounds';

import { THEME_SERVICE } from '@mgremy/core';
import { MgButton } from '@mgremy/ng-primitives/button';
import {
  MgCombobox,
  MgComboboxButton,
  MgComboboxDropdown,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';
import { MgInput } from '@mgremy/ng-primitives/input';
import { MgSwitch, MgSwitchThumb } from '@mgremy/ng-primitives/switch';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroArrowPath, heroChevronUpDown, heroMoon, heroSun } from '@ng-icons/heroicons/outline';

import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  reflectComponentType,
  signal,
  Type,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { codeToHtml } from 'shiki';

/**
 * Playground of a component (`<app-playground name="button">` in the markdown): renders its playground
 * (src/playgrounds), a control per input of its directive that the playground binds, and the matching code.
 */
@Component({
  selector: 'app-playground',
  imports: [
    NgComponentOutlet,
    NgIcon,
    MgButton,
    MgCombobox,
    MgComboboxButton,
    MgComboboxDropdown,
    MgComboboxOption,
    MgComboboxPortal,
    MgInput,
    MgSwitch,
    MgSwitchThumb,
  ],
  template: `
    <div class="overflow-hidden rounded-xl ring-1 ring-black/10 dark:ring-white/15">
      <div class="flex flex-col md:flex-row">
        <div
          class="relative flex min-h-72 min-w-0 flex-1 items-center justify-center bg-white p-10 text-black dark:bg-black dark:text-white"
          [class.dark]="previewTheme() === 'dark'"
          [class.light]="previewTheme() === 'light'">
          <div class="absolute top-2 right-2 flex gap-1">
            <button
              mgButton
              variant="ghost"
              size="sm"
              [attr.aria-label]="
                'Preview in ' + (previewTheme() === 'dark' ? 'light' : 'dark') + ' mode'
              "
              (click)="togglePreviewTheme()">
              <ng-icon [name]="previewTheme() === 'dark' ? 'heroSun' : 'heroMoon'" />
            </button>
            <button
              mgButton
              variant="ghost"
              size="sm"
              aria-label="Reset the playground"
              (click)="reset()">
              <ng-icon name="heroArrowPath" />
            </button>
          </div>

          <!-- The host of the component takes the whole width, so that the width of a w-full component does not follow its content -->
          <div class="w-full *:flex *:justify-center">
            @if (component(); as component) {
              <ng-container *ngComponentOutlet="component; inputs: values()" />
            }
          </div>
        </div>

        @if (controls().length > 0) {
          <div
            class="flex w-full shrink-0 flex-col gap-4 border-t border-black/10 p-4 md:w-60 md:border-t-0 md:border-l dark:border-white/15">
            @for (control of controls(); track control.name) {
              <div class="flex flex-col gap-1.5">
                <span
                  class="font-mono text-xs text-black/60 dark:text-white/60"
                  [id]="'playground-' + name() + '-' + control.name">
                  {{ control.name }}
                </span>

                @switch (control.kind) {
                  @case ('enum') {
                    <div
                      mgCombobox
                      [mgComboboxValue]="values()[control.name]"
                      (mgComboboxValueChange)="set(control.name, $event)">
                      <button
                        mgComboboxButton
                        [attr.aria-labelledby]="'playground-' + name() + '-' + control.name">
                        {{ values()[control.name] }}
                        <ng-icon name="heroChevronUpDown" />
                      </button>
                      <div
                        *mgComboboxPortal
                        mgComboboxDropdown>
                        @for (value of control.values; track $index) {
                          <div
                            mgComboboxOption
                            [mgComboboxOptionValue]="value">
                            {{ value }}
                          </div>
                        }
                      </div>
                    </div>
                  }
                  @case ('boolean') {
                    <button
                      mgSwitch
                      [attr.aria-labelledby]="'playground-' + name() + '-' + control.name"
                      [mgSwitchChecked]="values()[control.name] === true"
                      (mgSwitchCheckedChange)="set(control.name, $event)">
                      <span mgSwitchThumb></span>
                    </button>
                  }
                  @default {
                    <input
                      mgInput
                      [type]="control.kind === 'number' ? 'number' : 'text'"
                      [attr.aria-labelledby]="'playground-' + name() + '-' + control.name"
                      [value]="values()[control.name]"
                      (input)="setFromField(control, $any($event.target).value)" />
                  }
                }
              </div>
            }
          </div>
        }
      </div>

      @if (code()) {
        <div
          class="border-t border-black/10 text-sm *:m-0! *:overflow-x-auto *:rounded-none! *:p-4! dark:border-white/15"
          [innerHTML]="code()"></div>
      }
    </div>
  `,
  providers: [provideIcons({ heroArrowPath, heroChevronUpDown, heroMoon, heroSun })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'not-prose block' },
})
export class AppPlayground {
  private readonly _sanitizer = inject(DomSanitizer);
  private readonly _themeService = inject(THEME_SERVICE);

  readonly name = input.required<string>();

  protected readonly component = signal<Type<unknown> | undefined>(undefined);
  protected readonly controls = signal<ComponentInput[]>([]);
  protected readonly values = signal<Record<string, InputValue>>({});
  protected readonly code = signal<SafeHtml | undefined>(undefined);

  private readonly _template = signal('');
  private readonly _defaults = computed(() =>
    Object.fromEntries(this.controls().map((control) => [control.name, initialValue(control)]))
  );

  /** Theme of the preview only: follows the page until toggled */
  protected readonly previewTheme = linkedSignal(() => this._themeService.theme());

  /** Template of the playground with the values of the controls, the default ones left out */
  private readonly _source = computed(() => {
    const values = this.values();
    const defaults = this._defaults();

    return this.controls().reduce((template, control) => {
      const value = values[control.name];
      const binding = new RegExp(` ?\\[${control.name}\\]="${control.name}\\(\\)"`, 'g');
      const attribute =
        value === defaults[control.name]
          ? ''
          : typeof value === 'string'
            ? ` ${control.name}="${value}"`
            : ` [${control.name}]="${value}"`;

      return template.replace(binding, attribute);
    }, this._template());
  });

  constructor() {
    effect(async () => {
      const name = this.name();
      const [playground, metadata, template] = await Promise.all([
        loadPlayground(name),
        loadMetadata(name),
        loadPlaygroundTemplate(name),
      ]);

      if (!playground) return;

      // Controls: the playground inputs of the directive, among the inputs the playground component declares
      const declared =
        reflectComponentType(playground.default)?.inputs.map((x) => x.templateName) ?? [];
      const directive = metadata?.directives.find((x) => x.name === playground.directive);
      const controls =
        directive?.inputs.filter((x) => x.playground && declared.includes(x.name)) ?? [];

      this._template.set(template);
      this.controls.set(controls);
      this.values.set(this._defaults());
      this.component.set(playground.default);
    });

    effect(async () => {
      const source = this._source();

      this.code.set(
        source
          ? this._sanitizer.bypassSecurityTrustHtml(
              await codeToHtml(source, {
                lang: 'angular-html',
                themes: { light: 'material-theme-lighter', dark: 'material-theme-darker' },
              })
            )
          : undefined
      );
    });
  }

  protected set(name: string, value: InputValue): void {
    this.values.update((values) => ({ ...values, [name]: value }));
  }

  protected setFromField(control: ComponentInput, value: string): void {
    this.set(control.name, control.kind === 'number' ? Number(value) : value);
  }

  protected reset(): void {
    this.values.set(this._defaults());
    this.previewTheme.set(this._themeService.theme());
  }

  protected togglePreviewTheme(): void {
    this.previewTheme.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
  }
}
