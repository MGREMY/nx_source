import { THEME_SERVICE } from '@mgremy/core';
import { MgNavbar, MgNavbarContent, MgNavbarItem } from '@mgremy/ng-primitives-extended/navbar';
import { MgButton } from '@mgremy/ng-primitives/button';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroBars3, heroMoon, heroSun } from '@ng-icons/heroicons/outline';
import { octMarkGithub } from '@ng-icons/octicons';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MgButton,
    MgNavbar,
    MgNavbarContent,
    MgNavbarItem,
    NgIcon,
  ],
  template: `
    <header class="sticky top-0 z-50">
      <nav
        class="border-line bg-page py-3"
        mgNavbar>
        <a
          class="font-semibold"
          routerLink="/">
          &#64;mgremy
        </a>

        <div
          mgNavbarContent
          #navbarContent="mgNavbarContent">
          <ul>
            @for (link of links; track link.path) {
              <li>
                <a
                  mgNavbarItem
                  [routerLink]="link.path"
                  routerLinkActive
                  ariaCurrentWhenActive="page">
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>
        </div>

        <div class="ml-auto flex items-center gap-1 md:ml-0">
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
          <button
            class="md:hidden!"
            mgButton
            variant="ghost"
            size="sm"
            aria-label="Toggle the navigation"
            [attr.aria-expanded]="navbarContent.isOpen()"
            (click)="navbarContent.toggle()">
            <ng-icon name="heroBars3" />
          </button>
        </div>
      </nav>
    </header>

    <router-outlet />
  `,
  providers: [provideIcons({ heroBars3, heroSun, heroMoon, octMarkGithub })],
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
