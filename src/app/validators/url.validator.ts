import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export function urlValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const urlPattern = new RegExp('^(http(s)?://)?([\\w-]+\\.)+[\\w-]+(/[\\w- ./?%&=]*)?');
        const isValid = urlPattern.test(control.value);
        return isValid ? null : { invalidUrl: { value: control.value } };
    };
}
