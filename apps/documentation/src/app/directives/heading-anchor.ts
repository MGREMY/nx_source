import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  Injector,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

/**
 * Directive that adds anchor links to all headings with IDs within the host element.
 * Clicking the link icon copies the full URL with anchor to clipboard.
 */
@Directive({
  selector: '[appHeadingAnchor]',
  exportAs: 'appHeadingAnchor',
})
export class HeadingAnchor implements AfterViewInit {
  private readonly _elementRef = inject(ElementRef);
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _injector = inject(Injector);
  private readonly _renderer = inject(Renderer2);
  private readonly _router = inject(Router);

  constructor() {
    this._router.events
      .pipe(
        takeUntilDestroyed(),
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        afterNextRender(
          () => {
            this.updateAnchors();
          },
          { injector: this._injector }
        );
      });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this._platformId)) {
      this._addAnchorsToHeadings();
    }
  }

  updateAnchors(): void {
    this._addAnchorsToHeadings();
  }

  private _addAnchorsToHeadings(): void {
    const element = this._elementRef.nativeElement as HTMLElement;
    const headings = element.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]');
    const currentPath = this._router.url.split('#')[0]; // Get current path without hash

    headings.forEach((heading) => {
      // Skip the headings of the rendered components (date picker label...) and the ones already anchored
      if (
        heading.closest('app-playground, app-example') ||
        heading.querySelector('.heading-anchor')
      ) {
        return;
      }

      const id = heading.getAttribute('id');
      if (!id) {
        return;
      }

      // Create anchor link
      const anchor = this._renderer.createElement('a');
      this._renderer.setAttribute(anchor, 'href', `${currentPath}#${id}`);
      this._renderer.setAttribute(anchor, 'aria-label', `Link to ${heading.textContent}`);
      this._renderer.addClass(anchor, 'heading-anchor');

      // Add link icon (SVG)
      anchor.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      `;

      // Append anchor to end of heading
      this._renderer.appendChild(heading, anchor);
    });
  }
}
