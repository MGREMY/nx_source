import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface SidebarLink {
  label: string;
  path: string;
}

export interface SidebarSection {
  title: string;
  links: SidebarLink[];
}

/** Flat navigation: a title per section, and its links */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    @for (section of sections(); track section.title) {
      <p
        class="mt-6 mb-1.5 px-2 text-xs font-medium tracking-wide text-ink/50 uppercase first:mt-0">
        {{ section.title }}
      </p>
      <ul class="flex flex-col gap-px">
        @for (link of section.links; track link.path) {
          <li>
            <a
              class="block rounded-md px-2 py-1 text-sm text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink aria-[current=page]:bg-ink/5 aria-[current=page]:font-medium aria-[current=page]:text-ink"
              [routerLink]="link.path"
              routerLinkActive
              [routerLinkActiveOptions]="{ exact: true }"
              ariaCurrentWhenActive="page"
              (click)="navigated.emit()">
              {{ link.label }}
            </a>
          </li>
        }
      </ul>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class AppSidebar {
  readonly sections = input<SidebarSection[]>([]);

  /** A link was clicked: closes the drawer on small screens */
  readonly navigated = output();
}
