import { NgpDatePickerCellRender } from 'ng-primitives/date-picker';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgDatePickerCellRender]',
  providers: [],
  hostDirectives: [NgpDatePickerCellRender],
  exportAs: 'mgDatePickerCellRender',
})
export class MgDatePickerCellRender {}
