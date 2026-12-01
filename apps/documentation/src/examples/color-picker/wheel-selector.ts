import {
  Color,
  MgColorField,
  MgColorPicker,
  MgColorSwatch,
  MgColorWheel,
  MgColorWheelThumb,
} from '@mgremy/ng-primitives/color-picker';

import { Component } from '@angular/core';

@Component({
  imports: [MgColorPicker, MgColorField, MgColorWheel, MgColorWheelThumb, MgColorSwatch],
  template: `
    <div mgColorPicker class="justify-self-center" [mgColorPickerDefaultValue]="c">
      <div mgColorWheel>
        <div mgColorWheelThumb></div>
      </div>

      <div class="flex flex-row gap-4 items-center">
        <div mgColorSwatch></div>
        <input mgColorField aria-label="Hex" />
      </div>
    </div>
  `,
})
export default class WheelSelectorExample {
  readonly c = Color.parse('#00a6f4');
}
