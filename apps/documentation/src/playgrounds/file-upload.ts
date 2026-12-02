import { MgFileUpload, MgFileUploadConfig } from '@mgremy/ng-primitives/file-upload';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroDocumentArrowUp } from '@ng-icons/heroicons/outline';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgFileUpload';

@Component({
  imports: [MgFileUpload, NgIcon],
  template: `
    <div
      mgFileUpload
      [variant]="variant()"
      (mgFileUploadSelected)="onFileSelected($event)"
      (mgFileUploadRejected)="onFileRejected()"
      mgFileUploadMultiple>
      <div class="flex flex-col gap-3 items-center justify-center">
        <ng-icon name="heroDocumentArrowUp" />
        <span class="font-semibold text-lg">Select or drag and drop files here.</span>
      </div>
    </div>
  `,
  providers: [provideIcons({ heroDocumentArrowUp })],
})
export default class FileUpload {
  readonly variant = input<MgFileUploadConfig['variant']>('default');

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
