import { controlMatchValidator } from './control-match';

import { FormControl, FormGroup } from '@angular/forms';

const group = (password: string, confirmPassword: string) =>
  new FormGroup(
    { password: new FormControl(password), confirmPassword: new FormControl(confirmPassword) },
    { validators: controlMatchValidator('password', 'confirmPassword') }
  );

describe('controlMatchValidator', () => {
  it('is valid when every control has the same value', () => {
    expect(group('secret', 'secret').errors).toBeNull();
  });

  it('reports the controls when the values differ', () => {
    expect(group('secret', 'other').errors).toEqual({
      controlDoNotMatch: ['password', 'confirmPassword'],
    });
  });
});
