import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Group validator checking that every given control has the same value (e.g. a password and its confirmation).
 *
 * @returns `{ controlDoNotMatch: controls }` when the values differ, `null` otherwise
 *
 * @example
  new FormGroup(
    { password: new FormControl(''), confirmPassword: new FormControl('') },
    { validators: controlMatchValidator('password', 'confirmPassword') }
  );
 */
export function controlMatchValidator(...controls: string[]): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const values = controls.map((control) => group.get(control)?.value);

    return values.every((value) => value === values[0]) ? null : { controlDoNotMatch: controls };
  };
}
