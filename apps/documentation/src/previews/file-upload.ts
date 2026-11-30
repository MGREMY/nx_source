import { MgFileUpload, MgFileUploadConfig } from '@mgremy/ng-primitives/file-upload';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroDocumentArrowUp } from '@ng-icons/heroicons/outline';

import { Component } from '@angular/core';

@Component({
  imports: [MgFileUpload, NgIcon],
  template: `
    <div class="flex flex-col gap-y-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div
          mgFileUpload
          [variant]="variant"
          (mgFileUploadSelected)="onFileSelected($event)"
          (mgFileUploadRejected)="onFileRejected()"
          mgFileUploadMultiple>
          <div class="flex flex-col gap-3 items-center justify-center">
            <ng-icon name="heroDocumentArrowUp" />
            <span class="font-semibold text-lg">Select or drag and drop files here.</span>
          </div>
        </div>
      }
    </div>
  `,
  providers: [provideIcons({ heroDocumentArrowUp })],
})
export default class FileUpload {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgFileUploadConfig['variant'][];

  onFileSelected(files: FileList | null): void {
    if (files) {
      alert(`Selected ${files.length} files.`);
    } else {
      alert('Received `null`.');
    }
  }

  onFileRejected(): void {
    alert('File rejected.');
  }
}
