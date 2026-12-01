import { heroCodeBracket } from '@ng-icons/heroicons/outline';

import { injectContentFiles } from '@analogjs/content';
import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

interface ContentAttributes {
  sourceUrl?: string;
  primitiveUrl?: string;
}

/**
 * Directive that adds a source code link button next to H1 headings
 * when a sourceUrl is present in the page's frontmatter.
 */
@Directive({
  selector: '[appSourceLink]',
  exportAs: 'appSourceLink',
})
export class SourceLink implements AfterViewInit {
  private readonly _elementRef = inject(ElementRef);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _renderer = inject(Renderer2);
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _router = inject(Router);
  private readonly _contents = injectContentFiles<ContentAttributes>();

  private readonly _currentRoute = toSignal(
    this._router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this._router.url),
      startWith(this._router.url)
    )
  );

  ngAfterViewInit(): void {
    this._init();

    // Re-add when navigation changes
    this._router.events
      .pipe(
        takeUntilDestroyed(this._destroyRef),
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        setTimeout(() => {
          this._init();
        }, 0);
      });
  }

  private _init(): void {
    if (isPlatformBrowser(this._platformId)) {
      const attributes = this._getCurrentContentAttributes();
      const wrapper = this._getWrapper();

      if (!attributes?.primitiveUrl || !attributes?.sourceUrl) return;

      if (attributes.sourceUrl) {
        this._addSourceLink(wrapper, { sourceUrl: attributes.sourceUrl });
      }
      if (attributes.primitiveUrl) {
        this._addPrimitiveLink(wrapper, { primitiveUrl: attributes.primitiveUrl });
      }

      this._saveWrapperInDom(wrapper);
    }
  }

  private _getCurrentContentAttributes(): ContentAttributes | undefined {
    const currentRoute = this._currentRoute()?.replace(/[?#].*$/, '');

    for (const content of this._contents) {
      const filename = content.filename.replace(/^.*\/content/, '').replace(/\.md$/, '');

      if (filename === currentRoute) {
        return content.attributes;
      }
    }

    return undefined;
  }

  private _getWrapper(): HTMLSpanElement {
    // Create wrapper span to hold the button
    const wrapper = this._renderer.createElement('span');
    this._renderer.setAttribute(wrapper, 'class', 'inline-flex items-center');
    this._renderer.setAttribute(wrapper, 'data-links', '');

    return wrapper;
  }

  private _saveWrapperInDom(wrapper: HTMLSpanElement): void {
    const element = this._elementRef.nativeElement as HTMLElement;
    const h1 = element.querySelector('h1');
    if (!h1) return undefined;

    // Skip if links sections already exists
    if (h1.querySelector('[data-links]')) return undefined;

    // Wrap H1 content and its children in a the content container
    const contentWrapper = this._renderer.createElement('span') as HTMLSpanElement;
    this._renderer.setAttribute(contentWrapper, 'class', 'inline-flex items-center');

    // Move all existing children into the content wrapper
    while (h1.firstChild) this._renderer.appendChild(contentWrapper, h1.firstChild);

    // Make H1 a flex container with space-between while preserving existing classes
    const newClasses = `${h1.getAttribute('class') || ''} flex justify-between items-center`;
    this._renderer.setAttribute(h1, 'class', newClasses);

    // Append the content wrapper back to h1
    this._renderer.appendChild(h1, contentWrapper);

    // Append the wrapper into h1
    this._renderer.appendChild(h1, wrapper);
  }

  private _addSourceLink(
    wrapper: HTMLSpanElement,
    options: {
      sourceUrl: string;
    }
  ): void {
    if (wrapper.querySelector('[data-source-link]')) return;

    const anchor = this._renderer.createElement('a');
    this._renderer.setAttribute(anchor, 'href', options.sourceUrl);
    this._renderer.setAttribute(anchor, 'target', '_blank');
    this._renderer.setAttribute(anchor, 'rel', 'noopener noreferrer');
    this._renderer.setAttribute(anchor, 'aria-label', 'View source code on GitHub');
    this._renderer.setAttribute(anchor, 'title', 'View source code');
    this._renderer.setAttribute(anchor, 'data-source-link', '');
    this._renderer.setAttribute(
      anchor,
      'class',
      'inline-flex items-center justify-center w-7 h-7 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white [&>svg]:w-5 [&>svg]:h-5'
    );

    // Add code icon from ng-icons
    this._renderer.setProperty(anchor, 'innerHTML', heroCodeBracket);

    // Append anchor to wrapper, then wrapper to heading
    this._renderer.appendChild(wrapper, anchor);
  }

  private _addPrimitiveLink(
    wrapper: HTMLSpanElement,
    options: {
      primitiveUrl: string;
    }
  ): void {
    if (wrapper.querySelector('[data-primitive-link]')) return;

    const anchor = this._renderer.createElement('a');
    this._renderer.setAttribute(anchor, 'href', options.primitiveUrl);
    this._renderer.setAttribute(anchor, 'target', '_blank');
    this._renderer.setAttribute(anchor, 'rel', 'noopener noreferrer');
    this._renderer.setAttribute(anchor, 'aria-label', 'View primitive documentation');
    this._renderer.setAttribute(anchor, 'title', 'View primitive documentation');
    this._renderer.setAttribute(anchor, 'data-primitive-link', '');
    this._renderer.setAttribute(
      anchor,
      'class',
      'inline-flex items-center justify-center w-7 h-7 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white [&>svg]:w-5 [&>svg]:h-5'
    );

    // Add code icon from ng-icons
    this._renderer.setProperty(
      anchor,
      'innerHTML',
      '<svg viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="currentColor" stroke="none" stroke-width="0.00032"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M15.937 11.355l-2.057 4.879h4.433l-2.358-4.924-0.019 0.044zM15.964 4.3l-11.279 3.969 1.782 14.777 9.508 5.226 9.557-5.297 1.782-14.776-11.351-3.899zM20.744 21.849l-1.531-3.545h-6.25l-1.398 3.497-2.601 0.048 6.973-15.513 7.216 15.513h-2.41z"></path></g></svg>'
    );

    // Append anchor to wrapper, then wrapper to heading
    this._renderer.appendChild(wrapper, anchor);
  }
}
