import {
  Color,
  MgColorArea,
  MgColorAreaThumb,
  MgColorField,
  MgColorPicker,
  MgColorPickerConfig,
  MgColorSlider,
  MgColorSliderThumb,
  MgColorSliderTrack,
  MgColorSwatch,
} from '@mgremy/ng-primitives/color-picker';

import { Component } from '@angular/core';

@Component({
  imports: [
    MgColorPicker,
    MgColorArea,
    MgColorAreaThumb,
    MgColorSlider,
    MgColorSliderTrack,
    MgColorSliderThumb,
    MgColorField,
    MgColorSwatch,
  ],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgColorPicker [variant]="variant" [mgColorPickerDefaultValue]="c">
          <div mgColorArea mgColorAreaXChannel="saturation" mgColorAreaYChannel="brightness">
            <div mgColorAreaThumb></div>
          </div>

          <div mgColorSlider mgColorSliderChannel="hue">
            <div mgColorSliderTrack></div>
            <div mgColorSliderThumb></div>
          </div>

          <div class="flex flex-row gap-4 items-center">
            <div mgColorSwatch></div>
            <input mgColorField aria-label="Hex" />
          </div>
        </div>
      }
    </div>
  `,
})
export default class ColorPicker {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgColorPickerConfig['variant'][];
  readonly c = Color.parse('#00a6f4');
}
