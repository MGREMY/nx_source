import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { codeToHtml } from 'shiki';

type ComponentGroup = {
  name: string;
  content: string;
};

@Component({
  selector: 'app-css-content',
  imports: [NgClass],
  template: `
    <div class="flex grow flex-col">
      @if (selectedMetadata() && selectedMetadata()!.length > 1) {
        <div
          class="flex flex-row justify-around overflow-x-auto border-b border-b-black/10 transition-colors dark:border-b-white/15">
          @for (componentGroup of selectedMetadata(); track componentGroup.name) {
            <button
              class="w-full min-w-32 items-center border-b py-2 transition-colors hover:cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
              [ngClass]="{
                'border-black text-black dark:border-white dark:text-white':
                  selectedStyle() === componentGroup.name,
                'border-transparent text-black/75 dark:text-white/75':
                  selectedStyle() !== componentGroup.name,
              }"
              (click)="selectedStyle.set(componentGroup.name)">
              {{ componentGroup.name }}
            </button>
          }
        </div>
      }
      <div
        class="transition-[max-height] *:mt-0 *:mb-0 *:pb-0"
        [ngClass]="{
          'max-h-48 overflow-y-clip': isOpen() === false,
          'max-h-128 overflow-y-auto': isOpen() === true,
        }"
        [innerHTML]="style()"></div>
      <button
        class="h-8 w-full items-center rounded-b-md bg-black/5 transition-colors hover:cursor-pointer dark:bg-white/10"
        (click)="isOpen.update((x) => !x)">
        {{ isOpen() === false ? 'Show all' : 'Collapse' }}
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppCssContent {
  private readonly sanitizer = inject(DomSanitizer);

  private readonly metadatas = import.meta.glob<string>(
    '../../../../../tmp/packages/**/css/*.json',
    {
      import: 'default',
      query: '?source',
      eager: false,
    }
  );

  readonly name = input.required<string>();

  readonly isLoading = signal(false);
  readonly isOpen = signal(false);
  readonly selectedMetadata = signal<ComponentGroup[] | undefined>(undefined);
  readonly selectedStyle = signal<string>('');
  readonly style = signal<SafeHtml | string>('');

  constructor() {
    effect(async () => {
      const name = this.name();
      if (!name) return;

      await this.loadMetadata(name);
    });

    effect(async () => {
      const selectedMetadata = this.selectedMetadata();
      const selectedStyle = this.selectedStyle();
      if (!selectedMetadata || !selectedStyle) return;

      await this.generateStyle();
    });
  }

  private async loadMetadata(name: string): Promise<void> {
    this.isLoading.set(true);

    const metadatas = Object.entries(this.metadatas);

    for (const metadata of metadatas) {
      if (metadata[0].endsWith(`${name}.json`)) {
        await metadata[1]()
          .then((x) => JSON.parse(x) as ComponentGroup[])
          .then((x) =>
            x.sort((y, z) =>
              // If y.name === name, first
              // Else If z.name === name, first
              // Else compare string
              y.name === name ? -1 : z.name === name ? 1 : y.name.localeCompare(z.name)
            )
          )
          .then((x) => this.selectedMetadata.set(x))
          .then(() => this.isLoading.set(false));

        // Default set the selected style to the metadata file name (without extension)
        this.selectedStyle.set(name);

        return;
      }
    }

    this.isLoading.set(false);
  }

  private async generateStyle(): Promise<void> {
    const selectedStyle = this.selectedStyle();
    const selectedMetadata = this.selectedMetadata();
    const componentGroup = selectedMetadata?.find((x) => x.name === selectedStyle);

    if (!componentGroup) return;

    this.style.set(
      await codeToHtml(componentGroup.content.trim(), {
        lang: 'postcss',
        themes: {
          light: 'material-theme-lighter',
          dark: 'material-theme-darker',
        },
      }).then(this.sanitizer.bypassSecurityTrustHtml)
    );
  }
}
