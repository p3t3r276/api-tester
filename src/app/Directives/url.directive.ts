import { Directive } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidationErrors } from '@angular/forms';
import { urlValidator } from '../validators/url.validator';

@Directive({
    selector: '[urlValidate]',
    providers: [{ provide: NG_VALIDATORS, useExisting: UrlDirective, multi: true }]
})
export class UrlDirective implements Validator {
    validate(control: AbstractControl): ValidationErrors | null {
        return urlValidator()(control);
    }
}
