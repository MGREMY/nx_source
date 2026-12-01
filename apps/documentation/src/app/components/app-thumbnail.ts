import { loadPlayground } from '../data/playgrounds';

import { NgComponentOutlet } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  Type,
  viewChild,
} from '@angular/core';

/**
 * Inert preview of a component: its playground with the default inputs, scaled down to fit when it is larger than
 * the thumbnail (table, navbar, date picker...).
 */
@Component({
  selector: 'app-thumbnail',
  imports: [NgComponentOutlet],
  template: `
    <div
      #content
      class="w-max max-w-xl"
      inert
      [style.scale]="scale()">
      @if (component(); as component) {
        <ng-container *ngComponentOutlet="component" />
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex items-center justify-center overflow-hidden' },
})
export class AppThumbnail {
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _content = viewChild.required<ElementRef<HTMLElement>>('content');

  readonly name = input.required<string>();

  protected readonly component = signal<Type<unknown> | undefined>(undefined);
  protected readonly scale = signal(1);

  constructor() {
    effect(async () => {
      this.component.set((await loadPlayground(this.name()))?.default);
    });

    afterNextRender(() => {
      const observer = new ResizeObserver(() => this._fit());

      observer.observe(this._host.nativeElement);
      observer.observe(this._content().nativeElement);
      this._destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Scale computed from the layout sizes, which the `scale` property does not change */
  private _fit(): void {
    const host = this._host.nativeElement;
    const content = this._content().nativeElement;
    const margin = 32;

    if (content.offsetWidth === 0 || content.offsetHeight === 0) return;

    this.scale.set(
      Math.min(
        1,
        (host.clientWidth - margin) / content.offsetWidth,
        (host.clientHeight - margin) / content.offsetHeight
      )
    );
  }
}
