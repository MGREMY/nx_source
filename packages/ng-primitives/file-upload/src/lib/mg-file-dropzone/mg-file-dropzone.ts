import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectFileDropzoneState,
  NgpFileDropzone,
  provideFileDropzoneState,
} from 'ng-primitives/file-upload';

import { Directive, input } from '@angular/core';

export type MgnpFileDropzoneCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [
  mgnpFileDropzoneVariants,
  provideMgnpFileDropzoneConfig,
  injectMgnpFileDropzoneConfig,
] = createMgnpComponent<MgnpFileDropzoneCva>('file-dropzone', { variant: 'default' });

@Directive({
  selector: '[mgnpFileDropzone]',
  providers: [provideFileDropzoneState()],
  hostDirectives: [
    {
      directive: NgpFileDropzone,
      inputs: [
        'ngpFileDropzoneFileTypes:mgnpFileDropzoneFileTypes',
        'ngpFileDropzoneMultiple:mgnpFileDropzoneMultiple',
        'ngpFileDropzoneDirectory:mgnpFileDropzoneDirectory',
        'ngpFileDropzoneDisabled:mgnpFileDropzoneDisabled',
      ],
      outputs: [
        'ngpFileDropzoneSelected:mgnpFileDropzoneSelected',
        'ngpFileDropzoneRejected:mgnpFileDropzoneRejected',
        'ngpFileDropzoneDragOver:mgnpFileDropzoneDragOver',
      ],
    },
  ],
  exportAs: 'mgnpFileDropzone',
})
export class MgnpFileDropzone {
  readonly config = injectMgnpFileDropzoneConfig();
  readonly state = injectFileDropzoneState();

  readonly variant = input<MgnpFileDropzoneCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpFileDropzoneVariants({ variant: this.variant() }));
  }
}
