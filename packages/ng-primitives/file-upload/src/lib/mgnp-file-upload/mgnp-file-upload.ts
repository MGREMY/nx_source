import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectFileUploadState,
  NgpFileUpload,
  provideFileUploadState,
} from 'ng-primitives/file-upload';

import { Directive, input } from '@angular/core';

export type MgnpFileUploadCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpFileUploadVariants, provideMgnpFileUploadConfig, injectMgnpFileUploadConfig] =
  createMgnpComponent<MgnpFileUploadCva>('file-upload', { variant: 'default' });

@Directive({
  selector: '[mgnpFileUpload]',
  providers: [provideFileUploadState()],
  hostDirectives: [
    {
      directive: NgpFileUpload,
      inputs: [
        'ngpFileUploadFileTypes:mgnpFileUploadFileTypes',
        'ngpFileUploadMultiple:mgnpFileUploadMultiple',
        'ngpFileUploadDirectory:mgnpFileUploadDirectory',
        'ngpFileUploadDragDrop:mgnpFileUploadDragDrop',
        'ngpFileUploadDisabled:mgnpFileUploadDisabled',
      ],
      outputs: [
        'ngpFileUploadSelected:mgnpFileUploadSelected',
        'ngpFileUploadCanceled:mgnpFileUploadCanceled',
        'ngpFileUploadRejected:mgnpFileUploadRejected',
        'ngpFileUploadDragOver:mgnpFileUploadDragOver',
      ],
    },
  ],
  exportAs: 'mgnpFileUpload',
})
export class MgnpFileUpload {
  readonly config = injectMgnpFileUploadConfig();
  readonly state = injectFileUploadState();

  readonly variant = input<MgnpFileUploadCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpFileUploadVariants({ variant: this.variant() }));
  }
}
