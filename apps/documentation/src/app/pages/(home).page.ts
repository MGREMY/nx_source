import { HomeEventForm } from '../components/home/home-event-form';
import { HomeSnippet } from '../components/home/home-snippet';

import { THEME_SERVICE } from '@mgremy/core';
import { MgButton } from '@mgremy/ng-primitives/button';
import { MgSwitch, MgSwitchThumb } from '@mgremy/ng-primitives/switch';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroCheck, heroClipboard } from '@ng-icons/heroicons/outline';

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, MgButton, MgSwitch, MgSwitchThumb, NgIcon, HomeSnippet, HomeEventForm],
  template: `
    <main class="mx-auto flex max-w-5xl flex-col gap-24 px-5 pt-16 pb-24 sm:px-8 sm:pt-24">
      <section class="flex flex-col gap-8">
        <div class="flex max-w-3xl flex-col gap-5">
          <h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Styled Angular components, on your own elements
          </h1>
          <p class="max-w-2xl text-lg text-pretty text-ink/70">
            Put a directive on a native element: it gets the behavior and the accessibility of
            ng-primitives, and a style you can change. Try the values below.
          </p>
        </div>

        <app-home-snippet />

        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-2 font-mono text-sm">
            <code class="text-ink/70">{{ install }}</code>
            <button
              mgButton
              variant="ghost"
              size="sm"
              [attr.aria-label]="copied() ? 'Copied' : 'Copy the install command'"
              (click)="copy()">
              <ng-icon [name]="copied() ? 'heroCheck' : 'heroClipboard'" />
            </button>
          </div>
          <div class="flex gap-2">
            <a
              mgButton
              variant="primary"
              routerLink="/documentation/ng-primitives">
              Get started
            </a>
            <a
              mgButton
              variant="ghost"
              routerLink="/browse">
              Browse the components
            </a>
          </div>
        </div>
      </section>

      <section class="flex flex-col gap-8">
        <div class="flex max-w-2xl flex-col gap-3">
          <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">Built to work together</h2>
          <p class="text-ink/70">
            A form made of eight components and the signal forms of Angular: the errors show up in
            their field, the date opens in a popover, and creating the event shows a toast.
          </p>
        </div>

        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div
            class="rounded-xl p-6 ring-1 ring-line transition-colors sm:p-10"
            [class.dark]="exampleTheme() === 'dark'"
            [class.light]="exampleTheme() === 'light'"
            [class.bg-surface]="!opposite()"
            [class.bg-page]="opposite()">
            <app-home-event-form [theme]="exampleTheme()" />
          </div>

          <div class="flex flex-col gap-3 text-sm text-ink/70">
            <div class="flex items-center justify-between gap-3 font-medium text-ink">
              <span id="home-opposite-theme">Show it in {{ oppositeTheme() }} mode</span>
              <button
                mgSwitch
                aria-labelledby="home-opposite-theme"
                [mgSwitchChecked]="opposite()"
                (mgSwitchCheckedChange)="opposite.set($event)">
                <span mgSwitchThumb></span>
              </button>
            </div>
            <p>
              The components follow the closest <code class="text-ink">dark</code> or
              <code class="text-ink">light</code> class: a light block can sit in a dark page, and
              the other way around.
            </p>
          </div>
        </div>
      </section>

      <section class="grid gap-12 md:grid-cols-2">
        <div class="flex min-w-0 flex-col gap-5">
          <div class="flex flex-col gap-3">
            <h2 class="text-2xl font-semibold tracking-tight">The application around them</h2>
            <p class="text-ink/70">
              <a
                class="font-medium text-ink underline underline-offset-4"
                routerLink="/documentation/core"
                >&#64;mgremy/core</a
              >
              gives the services most applications need, each set up in
              <code class="text-ink">app.config.ts</code>.
            </p>
          </div>
          <dl class="divide-y divide-line border-y border-line">
            @for (service of services; track service.name) {
              <div class="flex flex-col gap-1 py-3">
                <dt class="flex flex-wrap items-baseline justify-between gap-x-4">
                  <a
                    class="font-medium hover:underline hover:underline-offset-4"
                    [routerLink]="service.path">
                    {{ service.name }}
                  </a>
                  <code class="text-xs text-ink/60">{{ service.provider }}</code>
                </dt>
                <dd class="text-sm text-ink/70">{{ service.description }}</dd>
              </div>
            }
          </dl>
        </div>

        <div class="flex min-w-0 flex-col gap-5">
          <div class="flex flex-col gap-3">
            <h2 class="text-2xl font-semibold tracking-tight">A new application, ready to run</h2>
            <p class="text-ink/70">
              The
              <a
                class="font-medium text-ink underline underline-offset-4"
                routerLink="/documentation/plugin/generator"
                >Nx generators</a
              >
              create a workspace and an application that already use every library.
            </p>
          </div>
          <pre
            class="overflow-x-auto rounded-lg bg-surface px-4 py-3 font-mono text-xs ring-1 ring-line sm:text-sm"><code><span class="block">npx create-nx-workspace --preset=&#64;mgremy/plugin</span><span class="block">nx g &#64;mgremy/plugin:app</span></code></pre>
          <ul class="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink/70 marker:text-ink/30">
            <li>The libraries, Tailwind and the configuration of every service</li>
            <li>Translations and a runtime configuration read at startup</li>
            <li>A Docker image and the GitHub workflows</li>
            <li>Lint, tests with coverage, Prettier and commit hooks</li>
          </ul>
          <p class="text-sm text-ink/70">
            The templates are opinionated: they expect the backend of
            <a
              class="font-medium text-ink underline underline-offset-4"
              href="https://github.com/MGREMY/my-app_back"
              target="_blank"
              rel="noopener noreferrer"
              >my-app_back</a
            >
            in front of the application.
          </p>
        </div>
      </section>
    </main>

    <footer class="mx-auto max-w-5xl px-5 sm:px-8">
      <div
        class="flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm text-ink/60">
        <span>Apache License 2.0</span>
        <div class="flex gap-5">
          <a
            class="hover:text-ink"
            href="https://github.com/MGREMY/nx_source"
            target="_blank"
            rel="noopener noreferrer">
            GitHub
          </a>
          <a
            class="hover:text-ink"
            href="https://www.npmjs.com/org/mgremy"
            target="_blank"
            rel="noopener noreferrer">
            npm
          </a>
        </div>
      </div>
    </footer>
  `,
  providers: [provideIcons({ heroCheck, heroClipboard })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomePage {
  private readonly _themeService = inject(THEME_SERVICE);

  protected readonly install = 'pnpm add @mgremy/ng-primitives @mgremy/styles';
  protected readonly copied = signal(false);
  protected readonly opposite = signal(false);
  protected readonly oppositeTheme = computed(() =>
    this._themeService.theme() === 'dark' ? 'light' : 'dark'
  );
  /** Class of the example: none follows the page, the opposite theme shows the nesting */
  protected readonly exampleTheme = computed(() => (this.opposite() ? this.oppositeTheme() : ''));

  protected readonly services = [
    {
      name: 'Configuration',
      provider: 'provideRuntimeConfig()',
      description: 'Values read at startup from assets/config.json, over the build-time ones.',
      path: '/documentation/core/services/config',
    },
    {
      name: 'Authentication',
      provider: 'provideAuthConfig()',
      description: 'Session handled by a BFF: the browser never holds a token.',
      path: '/documentation/core/services/auth',
    },
    {
      name: 'Theme',
      provider: 'provideThemeConfig()',
      description: 'Light, dark or the system preference, set on the page.',
      path: '/documentation/core/services/theme',
    },
    {
      name: 'Translation',
      provider: 'provideTranslationConfig()',
      description: 'The current language and the translations of the application.',
      path: '/documentation/core/services/translation',
    },
  ];

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.install);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
