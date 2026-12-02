import { createMgConfig } from '@mgremy/ng-primitives';
import { fileDropzone, type FileDropzoneVariant } from '@mgremy/styles';
import {
  injectFileDropzoneState,
  NgpFileDropzone,
  provideFileDropzoneState,
} from 'ng-primitives/file-upload';

import { computed, Directive, input } from '@angular/core';

export type MgFileDropzoneConfig = {
  variant: FileDropzoneVariant;
};

export const [provideMgFileDropzoneConfig, injectMgFileDropzoneConfig] =
  createMgConfig<MgFileDropzoneConfig>('file-dropzone', { variant: 'default' });

@Directive({
  selector: '[mgFileDropzone]',
  providers: [provideFileDropzoneState()],
  host: {
    'data-mg-slot': 'file-dropzone',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpFileDropzone,
      inputs: [
        'ngpFileDropzoneFileTypes:mgFileDropzoneFileTypes',
        'ngpFileDropzoneMultiple:mgFileDropzoneMultiple',
        'ngpFileDropzoneDirectory:mgFileDropzoneDirectory',
        'ngpFileDropzoneDisabled:mgFileDropzoneDisabled',
      ],
      outputs: [
        'ngpFileDropzoneSelected:mgFileDropzoneSelected',
        'ngpFileDropzoneRejected:mgFileDropzoneRejected',
        'ngpFileDropzoneDragOver:mgFileDropzoneDragOver',
      ],
    },
  ],
  exportAs: 'mgFileDropzone',
})
export class MgFileDropzone {
  readonly config = injectMgFileDropzoneConfig();
  readonly state = injectFileDropzoneState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<FileDropzoneVariant>(this.config.variant);

  protected readonly classes = computed(() => fileDropzone({ variant: this.variant() }));
}
