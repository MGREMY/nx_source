import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

interface Heading {
  level: number;
  id: string;
  text: string;
}

/** "On this page": the h2 and h3 of the page content */
@Component({
  selector: 'app-quick-links',
  template: `
    @if (links().length > 0) {
      <p class="mb-2 text-sm font-medium text-black dark:text-white">On this page</p>
      <ul class="flex flex-col gap-px border-l border-black/10 dark:border-white/15">
        @for (link of links(); track link.id) {
          <li>
            <a
              class="-ml-px block truncate border-l border-transparent py-1 text-sm text-black/60 transition-colors hover:border-black/40 hover:text-black dark:text-white/60 dark:hover:border-white/40 dark:hover:text-white"
              [class]="link.level === 3 ? 'pl-6' : 'pl-3'"
              [href]="'#' + link.id"
              (click)="scrollTo($event, link.id)">
              {{ link.text }}
            </a>
          </li>
        }
      </ul>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  exportAs: 'appQuickLinks',
})
export default class AppQuickLinks implements AfterViewInit {
  private readonly _router = inject(Router);
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _injector = inject(Injector);

  protected readonly links = signal<Heading[]>([]);

  constructor() {
    this._router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => afterNextRender(() => this.updateLinks(), { injector: this._injector }));
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this._platformId)) this.updateLinks();
  }

  updateLinks(): void {
    const headings = document
      .querySelector('[data-page-content]')
      ?.querySelectorAll('h2[id], h3[id]');

    this.links.set(
      Array.from(headings ?? [])
        .filter((heading) => !heading.closest('app-example, app-playground'))
        .map((heading) => ({
          level: Number(heading.tagName.slice(1)),
          id: heading.id,
          text: heading.textContent?.trim() ?? '',
        }))
    );
  }

  protected scrollTo(event: Event, id: string): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(history.state, '', `${this._router.url.split('#')[0]}#${id}`);
  }
}
