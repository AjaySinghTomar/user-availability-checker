import { AsyncValidatorFn, AbstractControl, ValidationErrors } from "@angular/forms";
import { Observable, of, timer, switchMap, map, catchError } from "rxjs";
import { UserService } from "../services/user.service";

export function usernameValidator(userService: UserService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);

    return timer(300).pipe(
      switchMap(() =>
        userService.checkUsername(control.value).pipe(
          map((isTaken) => (isTaken ? { usernameTaken: true } : null)),
          catchError(() => of({ serverError: true }))
        )
      )
    );
  };
}