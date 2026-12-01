import { HeadingAnchor } from '../directives/heading-anchor';
import { SourceLink } from '../directives/source-link';
import AppQuickLinks from './app-quick-links';
import { AppSidebar, SidebarSection } from './app-sidebar';

import { MgButton } from '@mgremy/ng-primitives/button';
import { MgDialog, MgDialogOverlay, MgDialogTrigger } from '@mgremy/ng-primitives/dialog';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroBars3BottomLeft } from '@ng-icons/heroicons/outline';

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Layout of the content pages: the navigation on the left, the page in the center, the headings of the page on the
 * right. `wide` drops both side columns and lets the page take the whole width.
 */
@Component({
  selector: 'app-page-layout',
  imports: [
    AppSidebar,
    AppQuickLinks,
    HeadingAnchor,
    SourceLink,
    MgButton,
    MgDialog,
    MgDialogOverlay,
    MgDialogTrigger,
    NgIcon,
  ],
  template: `
    <div class="mx-auto flex w-full max-w-screen-2xl">
      @if (!wide()) {
        <aside
          class="sticky top-14 hidden h-[calc(100dvh-(--spacing(14)))] w-64 shrink-0 overflow-y-auto border-r border-black/10 px-4 py-8 lg:block dark:border-white/15">
          <app-sidebar [sections]="sections()" />
        </aside>
      }

      <main
        class="min-w-0 flex-1 px-6 py-8"
        [class]="wide() ? '' : 'lg:px-12'">
        @if (!wide()) {
          <button
            class="mb-4 lg:hidden!"
            mgButton
            variant="ghost"
            size="sm"
            [mgDialogTrigger]="drawer">
            <ng-icon name="heroBars3BottomLeft" />
            Menu
          </button>
        }

        <article
          data-page-content
          appHeadingAnchor
          appSourceLink
          #headingAnchor="appHeadingAnchor"
          [class]="
            wide()
              ? 'mx-auto w-full max-w-screen-xl'
              : 'mx-auto prose prose-sm max-w-3xl dark:prose-invert'
          "
          (examplesLoaded)="quickLinks.updateLinks(); headingAnchor.updateAnchors()"
          (metadatasLoaded)="quickLinks.updateLinks(); headingAnchor.updateAnchors()">
          <ng-content />
        </article>
      </main>

      <aside
        class="sticky top-14 hidden h-[calc(100dvh-(--spacing(14)))] w-56 shrink-0 overflow-y-auto py-8 pr-4"
        [class]="wide() ? '' : 'xl:block'">
        <app-quick-links #quickLinks="appQuickLinks" />
      </aside>
    </div>

    <ng-template
      #drawer
      let-close="close">
      <div
        mgDialogOverlay
        mode="drawer"
        drawerPosition="start">
        <div
          class="overflow-y-auto"
          mgDialog>
          <app-sidebar
            [sections]="sections()"
            (navigated)="close()" />
        </div>
      </div>
    </ng-template>
  `,
  providers: [provideIcons({ heroBars3BottomLeft })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class AppPageLayout {
  readonly sections = input<SidebarSection[]>([]);
  readonly wide = input(false);
}
