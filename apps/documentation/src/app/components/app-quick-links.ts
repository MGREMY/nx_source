import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  Injector,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { HeadingData } from 'marked-gfm-heading-id';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-quick-links',
  template: `
    <h2 class="mb-2 font-semibold text-black transition-colors dark:text-white">On this page</h2>
    <ul>
      @for (link of links(); track link.id) {
        <li>
          <button
            class="block h-8 cursor-pointer items-center truncate rounded-lg py-1.5 font-light text-black/75 transition-colors hover:text-black dark:text-white/75 dark:hover:text-white"
            [class.pl-4]="link.level === 3">
            {{ link.text }}
          </button>
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  exportAs: 'appQuickLinks',
})
export default class AppQuickLinks implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);
  private readonly changeDetector = inject(ChangeDetectorRef);

  protected readonly links = signal<HeadingData[]>([]);

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        afterNextRender(
          () => {
            this.updateLinks();
          },
          { injector: this.injector }
        );
      });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateLinks();
    }
  }

  updateLinks(): void {
    this.links.set(getHeadingList());
    this.changeDetector.detectChanges();
  }
}

function getHeadingList(): HeadingData[] {
  const content = document.querySelector('[data-page-content]');
  const headings = content?.querySelectorAll('h2, h3');

  return Array.from(headings ?? [])
    .filter((x) => !x.closest('app-example'))
    .filter((x) => !x.closest('app-preview'))
    .map((heading) => {
      return {
        level: parseInt(heading.tagName.slice(1)),
        id: heading.id,
        text: heading.textContent,
      } as HeadingData;
    });
}
