import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UserService {
  private takenUsernames: string[] = ['admin', 'test', 'user123'];

  // Check if username is already taken
  checkUsername(username: string): Observable<boolean> {
    const isTaken = this.takenUsernames.includes(username.toLowerCase());
    return of(isTaken).pipe(
      delay(500),
      map((taken) => {
        // simulate random error
        if (Math.random() < 0.05) {
          throw new Error('Network error');
        }
        return taken;
      })
    );
  }

  // Save username to in-memory array
  saveUser(data: { username: string }): Observable<any> {
    const username = data.username.toLowerCase();

    if (!this.takenUsernames.includes(username)) {
      this.takenUsernames.push(username);
    }

    console.log('Saved usernames:', this.takenUsernames);
    return of(data).pipe(delay(500));
  }

  // Optional: get all saved usernames
  getSavedUsers(): string[] {
    return [...this.takenUsernames];
  }
}