import { AppThumbnail } from '../../components/app-thumbnail';
import { injectBrowseComponents } from '../../data/components';

import { THEME_SERVICE } from '@mgremy/core';
import { MgButton } from '@mgremy/ng-primitives/button';
import { MgInput } from '@mgremy/ng-primitives/input';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroMagnifyingGlass, heroMoon, heroSun } from '@ng-icons/heroicons/outline';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/** Grid of the components, previewed with their playground, in the theme chosen for the grid */
@Component({
  imports: [AppThumbnail, MgButton, MgInput, NgIcon, RouterLink],
  template: `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center gap-2">
        <div class="relative basis-full sm:flex-1 sm:basis-auto">
          <ng-icon
            class="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-black/40 dark:text-white/40"
            name="heroMagnifyingGlass" />
          <input
            class="w-full pl-8"
            mgInput
            type="search"
            placeholder="Search components..."
            aria-label="Search components"
            [value]="query()"
            (input)="query.set($any($event.target).value)" />
        </div>
        <div
          class="flex items-center gap-1 rounded-lg p-0.5 ring-1 ring-black/10 dark:ring-white/15"
          role="group"
          aria-label="Filter by package">
          @for (option of packageOptions; track option.value) {
            <button
              mgButton
              size="sm"
              [variant]="selectedPackage() === option.value ? 'default' : 'ghost'"
              [attr.aria-pressed]="selectedPackage() === option.value"
              (click)="selectedPackage.set(option.value)">
              {{ option.label }}
            </button>
          }
        </div>
        <button
          mgButton
          variant="ghost"
          [attr.aria-label]="
            'Show the components in ' + (gridTheme() === 'dark' ? 'light' : 'dark') + ' mode'
          "
          (click)="toggleGridTheme()">
          <ng-icon [name]="gridTheme() === 'dark' ? 'heroSun' : 'heroMoon'" />
        </button>
      </div>

      <div
        class="grid grid-cols-[repeat(auto-fill,minmax(--spacing(56),1fr))] gap-4"
        [class.dark]="gridTheme() === 'dark'"
        [class.light]="gridTheme() === 'light'">
        @for (component of filteredComponents(); track component.slug) {
          <a
            class="group flex flex-col overflow-hidden rounded-xl bg-white text-black ring-1 ring-black/10 transition hover:ring-black/30 dark:bg-black dark:text-white dark:ring-white/15 dark:hover:ring-white/40"
            [routerLink]="['/browse', component.slug]">
            <app-thumbnail
              class="h-44"
              [name]="component.slug" />
            <span
              class="border-t border-black/10 px-3 py-2 text-sm font-medium dark:border-white/15">
              {{ component.name }}
            </span>
          </a>
        } @empty {
          <p class="col-span-full py-12 text-center text-sm text-black/60 dark:text-white/60">
            No component matches your search.
          </p>
        }
      </div>
    </div>
  `,
  providers: [provideIcons({ heroMagnifyingGlass, heroMoon, heroSun })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BrowseIndexPage {
  private readonly _themeService = inject(THEME_SERVICE);

  private readonly _components = injectBrowseComponents();

  /** "All", then one option per package of the components */
  protected readonly packageOptions = [
    { label: 'All', value: undefined },
    ...[...new Set(this._components.map((component) => component.package))]
      .sort()
      .map((name) => ({ label: name, value: name })),
  ];

  protected readonly query = signal('');
  protected readonly selectedPackage = signal<string | undefined>(undefined);
  protected readonly filteredComponents = computed(() => {
    const query = this.query().trim().toLowerCase();
    const selectedPackage = this.selectedPackage();

    return this._components.filter(
      (component) =>
        component.name.toLowerCase().includes(query) &&
        (selectedPackage === undefined || component.package === selectedPackage)
    );
  });

  /** Theme of the grid only: follows the page until toggled */
  protected readonly gridTheme = linkedSignal(() => this._themeService.theme());

  protected toggleGridTheme(): void {
    this.gridTheme.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
  }
}
