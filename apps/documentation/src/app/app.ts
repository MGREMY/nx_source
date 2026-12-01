import { THEME_SERVICE } from '@mgremy/core';
import { MgButton } from '@mgremy/ng-primitives/button';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroMoon, heroSun } from '@ng-icons/heroicons/outline';
import { octMarkGithub } from '@ng-icons/octicons';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MgButton, NgIcon],
  template: `
    <header
      class="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-sm dark:border-white/15 dark:bg-black/80">
      <div class="mx-auto flex h-14 max-w-screen-2xl items-center gap-4 px-6">
        <a
          class="mr-2 font-semibold"
          routerLink="/">
          &#64;mgremy
        </a>

        <nav class="flex items-center gap-1">
          @for (link of links; track link.path) {
            <a
              class="aria-[current=page]:bg-black/5 aria-[current=page]:text-black dark:aria-[current=page]:bg-white/10 dark:aria-[current=page]:text-white"
              mgButton
              variant="ghost"
              size="sm"
              [routerLink]="link.path"
              routerLinkActive
              ariaCurrentWhenActive="page">
              {{ link.label }}
            </a>
          }
        </nav>

        <div class="ml-auto flex items-center gap-1">
          <a
            mgButton
            variant="ghost"
            size="sm"
            href="https://github.com/mgremy/nx_source"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository">
            <ng-icon name="octMarkGithub" />
          </a>
          <button
            mgButton
            variant="ghost"
            size="sm"
            [attr.aria-label]="'Switch to ' + (theme() === 'dark' ? 'light' : 'dark') + ' mode'"
            (click)="toggleTheme()">
            <ng-icon [name]="theme() === 'dark' ? 'heroSun' : 'heroMoon'" />
          </button>
        </div>
      </div>
    </header>

    <router-outlet />
  `,
  providers: [provideIcons({ heroSun, heroMoon, octMarkGithub })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-h-screen' },
})
export class AppComponent {
  private readonly _themeService = inject(THEME_SERVICE);

  protected readonly theme = this._themeService.theme;
  protected readonly links = [
    // The documentation routes start at its folders: the first one is the overview of the core library
    { label: 'Documentation', path: '/documentation/core' },
    { label: 'Browse', path: '/browse' },
  ];

  toggleTheme(): void {
    this._themeService.toggle();
  }
}
