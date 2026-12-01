import { MgDialog, MgDialogOverlay } from '@mgremy/ng-primitives/dialog';
import { NgpDialogContext, NgpDialogManager } from 'ng-primitives/dialog';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDown } from '@ng-icons/heroicons/outline';

import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  Injector,
  input,
  linkedSignal,
  model,
  OnInit,
  TemplateRef,
  viewChild,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

export type SidebarTree = {
  label: string;
  order: number;
  icon?: string;
} & (
  | {
      path: string;
      tree?: SidebarTree[];
    }
  | {
      path?: string;
      tree: SidebarTree[];
    }
);

@Component({
  selector: 'app-sidebar-item',
  imports: [NgClass, NgIcon],
  template: `
    <div class="flex items-center">
      <button
        class="w-full cursor-pointer rounded-lg p-1 pl-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        [ngClass]="{
          'text-black dark:text-white': isActive(),
        }"
        (click)="onClick()">
        <h2 class="mb-1 flex items-center justify-between gap-2 transition-colors">
          <span class="flex items-center gap-2">
            @if (item().icon) {
              <ng-icon
                class="transition-colors"
                [svg]="item().icon" />
            }
            {{ item().label }}
          </span>
        </h2>
      </button>
      @if (item().tree && item().tree!.length > 0) {
        <button
          class="cursor-pointer rounded-lg p-1 px-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          (click)="toggle()">
          <ng-icon
            class="transition"
            [ngClass]="{
              'rotate-180': isOpen(),
            }"
            name="heroChevronDown" />
        </button>
      }
    </div>

    @if (item().tree) {
      <div
        class="border-l border-l-black/10 pl-4 transition-all dark:border-l-white/15"
        [ngClass]="{
          hidden: !isOpen(),
        }">
        <ol class="mb-2">
          @for (child of item().tree; track $index) {
            <app-sidebar-item [item]="child" />
          }
        </ol>
      </div>
    }
  `,
  providers: [provideIcons({ heroChevronDown })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppSidebarItem {
  private readonly _router = inject(Router);
  private readonly _children = viewChildren(AppSidebarItem);

  readonly item = input.required<SidebarTree>();

  readonly currentPath = toSignal(
    this._router.events.pipe(
      filter((x) => x instanceof NavigationEnd),
      map(() => this._router.url)
    ),
    { initialValue: this._router.url }
  );
  readonly isActive = computed((): boolean => {
    const currentPath = this.currentPath();
    const path = this.item().path;

    if (path && currentPath.split('?')[0].split('&')[0].split('#')[0] === path) return true;

    return this._children().some((x) => x.isActive());
  });
  readonly isOpen = linkedSignal(() => this.isActive());

  onClick(): void {
    const children = this.item().tree;
    const path = this.item().path;

    if (path) this._router.navigateByUrl(path);

    if (children && children.length > 0) this.toggle();
  }

  toggle(isOpen?: boolean | undefined): void {
    if (isOpen === undefined) {
      this.isOpen.set(!this.isOpen());
      return;
    }

    this.isOpen.set(isOpen);
  }
}

@Component({
  selector: 'app-sidebar',
  imports: [AppSidebarItem, NgTemplateOutlet, MgDialog, MgDialogOverlay],
  template: `
    <ng-container [ngTemplateOutlet]="content" />

    <ng-template #drawer>
      <div
        mgDialogOverlay
        mode="drawer"
        drawerPosition="start">
        <div
          mgDialog
          class="w-10/12 overflow-y-auto">
          <ng-container [ngTemplateOutlet]="content" />
        </div>
      </div>
    </ng-template>

    <ng-template #content>
      @for (child of tree(); track $index) {
        <app-sidebar-item [item]="child" />
      }
    </ng-template>
  `,
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppSidebar implements OnInit {
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _injector = inject(Injector);
  private readonly _ngpDialogManager = inject(NgpDialogManager);

  private readonly _drawer = viewChild.required<TemplateRef<NgpDialogContext>>('drawer');

  readonly isOpen = model<boolean>(false);
  readonly tree = input<SidebarTree[]>([]);

  ngOnInit() {
    effect(
      () => {
        const isOpen = this.isOpen();
        const drawer = this._drawer();

        if (this.tree() === undefined) return;

        if (isOpen && drawer) {
          this._ngpDialogManager
            .open(drawer)
            .closed.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this.isOpen.set(false));
        }
      },
      { injector: this._injector }
    );
  }
}
