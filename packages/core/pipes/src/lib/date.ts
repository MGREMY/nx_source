import { TRANSLATION_SERVICE } from '@mgremy/core';

import { DatePipe } from '@angular/common';
import { inject, Pipe, PipeTransform } from '@angular/core';

/**
 * `DatePipe` following the current language.
 *
 * Impure because the language can change without the input changing; the `DatePipe` is only re-created when the
 * language changes.
 */
@Pipe({
  name: 'localizedDate',
  pure: false,
})
export class LocalizedDatePipe implements PipeTransform {
  private readonly _translationService = inject(TRANSLATION_SERVICE);
  private _datePipe: DatePipe | undefined;
  private _datePipeLanguage: string | undefined;

  transform(
    value: Date | string | number | null | undefined,
    format?: string,
    timezone?: string
  ): string | null {
    const language = this._translationService.currentLanguage();

    if (this._datePipe === undefined || this._datePipeLanguage !== language) {
      this._datePipe = new DatePipe(language);
      this._datePipeLanguage = language;
    }

    return this._datePipe.transform(value, format, timezone);
  }
}
