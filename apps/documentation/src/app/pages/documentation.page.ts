import AppQuickLinks from '../components/app-quick-links';
import { AppSidebar, SidebarTree } from '../components/app-sidebar';
import { HeadingAnchor } from '../directives/heading-anchor';
import { SourceLink } from '../directives/source-link';

import { NgIcon, provideIcons } from '@ng-icons/core';
import * as ICON from '@ng-icons/heroicons/outline';
import { heroBars3BottomLeft } from '@ng-icons/heroicons/outline';

import { injectContentFiles } from '@analogjs/content';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface ContentAttributes {
  name: string;
  order?: number;
  icon?: string;
  sourceUrl?: string;
  primitiveUrl?: string;
  attrOnly?: boolean;
}

@Component({
  imports: [AppSidebar, RouterOutlet, AppQuickLinks, HeadingAnchor, SourceLink, NgIcon],
  template: `
    @if (!sidebarOpen()) {
      <button
        class="absolute top-16 left-4 inline-flex h-6 w-6 cursor-pointer items-center justify-center lg:hidden"
        (click)="toggleSidebar()">
        <ng-icon name="heroBars3BottomLeft" />
      </button>
    }

    <div
      class="flex max-h-[calc(100dvh-(--spacing(16)))] min-h-[calc(100dvh-(--spacing(16)))] gap-8 divide-x divide-black/10 px-6 pt-6 pb-0 lg:pt-3 dark:divide-white/15">
      <aside class="sticky left-0 z-1 hidden w-sm shrink-0 overflow-y-scroll pr-2 lg:inline-block">
        <app-sidebar
          [(isOpen)]="sidebarOpen"
          [tree]="sidebarTree" />
      </aside>

      <main class="flex min-h-0 w-full min-w-0 gap-6">
        <article
          class="prose max-w-none min-w-0 flex-auto scrollbar-none overflow-y-scroll dark:prose-invert"
          data-page-content
          appHeadingAnchor
          appSourceLink
          #headingAnchor="appHeadingAnchor"
          #sourceLink="appSourceLink"
          (examplesLoaded)="quickLinks.updateLinks()"
          (examplesLoaded)="headingAnchor.updateAnchors()"
          (metadatasLoaded)="quickLinks.updateLinks()"
          (metadatasLoaded)="headingAnchor.updateAnchors()">
          <router-outlet />
        </article>

        <app-quick-links
          #quickLinks="appQuickLinks"
          class="hidden w-56 shrink-0 xl:inline-block" />
      </main>
    </div>
  `,
  providers: [provideIcons({ heroBars3BottomLeft })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DocumentationPage implements OnInit {
  protected readonly contents = injectContentFiles<ContentAttributes>();

  readonly sidebarOpen = signal(false);

  readonly sidebarTree = [] as SidebarTree[];

  ngOnInit(): void {
    const contents = this.contents.map((x) => ({
      ...x,
      filename: x.filename.replace('apps/documentation/src/content/', ''),
    }));

    for (const content of contents) {
      let currentTree = this.sidebarTree;
      const segments = content.filename.split('/');

      for (let i = 0; i < segments.length; i++) {
        const segment = segments[i];
        const currentSegment = currentTree.find((x) => x.label === segment);

        if (currentSegment) {
          // tree must not be null because it has been created before as a tree type folder (with tree set)
          // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
          currentTree = currentSegment.tree!;

          continue;
        }

        if (!segment.endsWith('.md')) {
          currentTree.push({
            label: segment,
            order: content.attributes.order ?? Infinity,
            path: segment,
            tree: [],
          });
        } else if (segment === 'index.md') {
          currentTree.push({
            label: segment,
            order: content.attributes.order ?? Infinity,
            path: content.attributes.attrOnly ? undefined : segment,
            icon: ICON[content.attributes.icon as keyof typeof ICON],
          } as SidebarTree); // Force as SidebarTree, not valid for the definition but with normalizeSidebarTree method we reorganize it
        } else {
          currentTree.push({
            label: segment,
            order: content.attributes.order ?? Infinity,
            path: segment,
            icon: ICON[content.attributes.icon as keyof typeof ICON],
          });
        }

        // tree must not be null because it has been created before as a tree type folder (with tree set)
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        currentTree = currentTree.find((x) => x.label === segment)!.tree!;
      }
    }

    const normalizeSidebarTree = (sidebarTree: SidebarTree, basePath: string): void => {
      if (!sidebarTree.path?.endsWith('.md')) {
        const path = `${basePath}/${sidebarTree.path}`;

        for (const child of sidebarTree.tree ?? []) {
          if (child.path === 'index.md' || child.path === undefined) {
            sidebarTree.icon = child.icon;
            sidebarTree.path = child.path ? path : undefined;
          } else {
            normalizeSidebarTree(child, path);
          }
        }

        sidebarTree.label = sidebarTree.label
          .split('-')
          .map((word) => `${word.at(0)?.toUpperCase()}${word.slice(1)}`)
          .join(' ')
          .replace('.md', '');
        sidebarTree.tree =
          sidebarTree.tree
            ?.filter((x) => x.label !== 'index.md')
            // Sort by type first or by order
            // If a is folder and b not, b is before
            // If b is folder and a not, a is before
            // Otherwise check by order value
            .sort((a, b) =>
              a.tree && a.tree.length > 0 && !b.tree
                ? 1
                : !a.tree && b.tree && b.tree.length > 0
                  ? -1
                  : a.order === b.order
                    ? a.label.localeCompare(b.label)
                    : a.order - b.order
            ) ?? [];

        return;
      }

      sidebarTree.path = `${basePath}/${sidebarTree.path.replace('.md', '')}`;
      sidebarTree.label = sidebarTree.label
        .split('-')
        .map((word) => `${word.at(0)?.toUpperCase()}${word.slice(1)}`)
        .join(' ')
        .replace('.md', '');
    };

    for (const sidebarTree of this.sidebarTree) {
      normalizeSidebarTree(sidebarTree, '');
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((x) => !x);
  }
}
