import { Component } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { tap } from 'rxjs';
import { UserService } from 'src/app/services/user.service';
import { usernameValidator } from 'src/app/validators/username.validator';

@Component({
  selector: 'app-username-checker',
  templateUrl: './username-checker.component.html',
  styleUrls: ['./username-checker.component.scss']
})
export class UsernameCheckerComponent {

 status: 'idle' | 'checking' | 'available' | 'taken' | 'error' = 'idle';

  form = this.fb.group({
    username: [
      '',
      {
        validators: [Validators.required],
        asyncValidators: [usernameValidator(this.userService)],
        updateOn: 'change'
      }
    ]
  });

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.listenToStatus();
  }

  private listenToStatus() {
    this.form.get('username')!.statusChanges
      .pipe(
        tap(() => this.status = 'checking')
      )
      .subscribe((status) => {
        const control = this.form.get('username');

        if (status === 'PENDING') {
          this.status = 'checking';
        } else if (status === 'VALID') {
          this.status = 'available';
        } else if (control?.errors?.['usernameTaken']) {
          this.status = 'taken';
        } else if (control?.errors?.['serverError']) {
          this.status = 'error';
        } else {
          this.status = 'idle';
        }
      });
  }

  submit() {
  if (this.form.valid) {
    this.userService.saveUser(this.form.value).subscribe({
      next: (data) => {
        alert(`User saved: ${data.username}`);
        this.form.reset();
        this.status = 'idle';
      },
      error: () => {
        alert('Failed to save user');
      }
    });
  }
}
}

