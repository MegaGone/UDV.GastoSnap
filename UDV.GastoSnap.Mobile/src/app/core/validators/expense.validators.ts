import { AbstractControl, ValidationErrors } from '@angular/forms';

export function notFutureDate(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const selected = new Date(control.value).getTime();
  if (Number.isNaN(selected)) return { invalidDate: true };
  return selected > Date.now() ? { futureDate: true } : null;
}

export function maxTwoDecimals(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === '' || value === undefined) return null;
  const num = Number(value);
  if (Number.isNaN(num)) return { notANumber: true };
  if (num <= 0) return { min: true };
  return Math.round(num * 100) === num * 100 ? null : { maxDecimals: true };
}
