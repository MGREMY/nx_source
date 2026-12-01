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

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgColorPicker';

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
    <div mgColorPicker [variant]="variant()" [mgColorPickerDefaultValue]="c">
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
  `,
})
export default class ColorPicker {
  readonly variant = input<MgColorPickerConfig['variant']>('default');
  readonly c = Color.parse('#00a6f4');
}
