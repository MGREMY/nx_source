import { MgButton } from '@mgremy/ng-primitives/button';

import { injectContentFiles } from '@analogjs/content';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, MgButton],
  template: `
    <main class="flex flex-col items-center p-6">
      <div class="grid w-full grid-cols-1 gap-6 lg:w-3/4 lg:grid-cols-2 lg:gap-0">
        <div class="flex flex-col items-center justify-center gap-6">
          <h1 class="text-4xl font-bold text-black sm:text-6xl dark:text-white">@mgremy</h1>
          <ul class="list-inside">
            <li>
              <span class="font-semibold text-black dark:text-white">
                {{ componentCount }}+ styled components
              </span>
              - Built on headless
              <span class="font-bold italic">ng-primitives</span>
            </li>
            <li>
              <span class="font-semibold text-black dark:text-white">Tailwindcss 4</span>
              - Styled with prefixed, precompiled utilities
            </li>
            <li>
              <span class="font-semibold text-black dark:text-white">Accessible by default</span>
              - WAI-ARIA compliant via
              <span class="font-bold italic">ng-primitives</span>
            </li>
            <li>
              <span class="font-semibold text-black dark:text-white">Zoneless ready</span>
              - Build for Angular's future
            </li>
          </ul>
        </div>
        <div class="flex flex-col items-center justify-center gap-6 md:flex-row">
          <a
            mgButton
            size="lg"
            variant="ghost"
            [routerLink]="['/', 'documentation', 'core']">
            Get Started
          </a>
          <a
            mgButton
            size="lg"
            variant="ghost"
            [routerLink]="['/', 'browse']">
            Browse components
          </a>
          <div class="flex flex-col gap-4 sm:flex-row">
            <a
              mgButton
              size="lg"
              variant="primary"
              href="https://github.com/MGREMY/nx_source"
              target="_blank"
              rel="noopener noreferrer">
              Github
            </a>
            <a
              mgButton
              size="lg"
              variant="primary"
              href="https://www.npmjs.com/package/@mgremy/ng-primitives"
              target="_blank"
              rel="noopener noreferrer">
              NpmJS
            </a>
          </div>
        </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomePage {
  protected readonly componentCount = injectContentFiles((x) =>
    x.filename.includes('/content/browse/')
  ).length;
}
