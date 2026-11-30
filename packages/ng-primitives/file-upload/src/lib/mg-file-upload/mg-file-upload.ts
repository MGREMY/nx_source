import { createMgConfig } from '@mgremy/ng-primitives';
import { fileUpload, type FileUploadVariant } from '@mgremy/styles';
import {
  injectFileUploadState,
  NgpFileUpload,
  provideFileUploadState,
} from 'ng-primitives/file-upload';

import { computed, Directive, input } from '@angular/core';

export type MgFileUploadConfig = {
  variant: FileUploadVariant;
};

export const [provideMgFileUploadConfig, injectMgFileUploadConfig] =
  createMgConfig<MgFileUploadConfig>('file-upload', { variant: 'default' });

@Directive({
  selector: '[mgFileUpload]',
  providers: [provideFileUploadState()],
  host: {
    'data-mg-slot': 'file-upload',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpFileUpload,
      inputs: [
        'ngpFileUploadFileTypes:mgFileUploadFileTypes',
        'ngpFileUploadMultiple:mgFileUploadMultiple',
        'ngpFileUploadDirectory:mgFileUploadDirectory',
        'ngpFileUploadDragDrop:mgFileUploadDragDrop',
        'ngpFileUploadDisabled:mgFileUploadDisabled',
      ],
      outputs: [
        'ngpFileUploadSelected:mgFileUploadSelected',
        'ngpFileUploadCanceled:mgFileUploadCanceled',
        'ngpFileUploadRejected:mgFileUploadRejected',
        'ngpFileUploadDragOver:mgFileUploadDragOver',
      ],
    },
  ],
  exportAs: 'mgFileUpload',
})
export class MgFileUpload {
  readonly config = injectMgFileUploadConfig();
  readonly state = injectFileUploadState();

  readonly variant = input<FileUploadVariant>(this.config.variant);

  protected readonly classes = computed(() => fileUpload({ variant: this.variant() }));
}
