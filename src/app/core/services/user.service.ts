import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User } from '../models/user.models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  findUserByPhone(phone: string): Observable<User | undefined> {
    return this.http.get<User[]>(`${this.API_URL}/users?phone=${phone}`).pipe(
      map((users) => (users && users.length > 0 ? users[0] : undefined)),
      catchError((error) => {
        console.error('Error finding user by phone:', error);
        return of(undefined);
      })
    );
  }

  findUserByEmail(email: string): Observable<User | undefined> {
    return this.http.get<User[]>(`${this.API_URL}/users?email=${email}`).pipe(
      map((users) => (users && users.length > 0 ? users[0] : undefined)),
      catchError((error) => {
        console.error('Error finding user by email:', error);
        return of(undefined);
      })
    );
  }

  getUserById(id: number): Observable<User | null> {
    return this.http.get<User[]>(`${this.API_URL}/users?id=${id}`).pipe(
      map((users) => (users && users.length > 0 ? users[0] : null)),
      catchError((error) => {
        console.error('Error getting user by id:', error);
        return of(null);
      })
    );
  }

  // updateUser(user: User): Observable<User> {
  //   return this.http.put<User>(`${this.API_URL}/users/${user.id}`, user).pipe(
  //     catchError((error) => {
  //       console.error('Error updating user:', error);
  //       throw error;
  //     })
  //   );
  // }
  updateUser(user: Partial<User> & { id: number }): Observable<User> {
    return this.http.patch<User>(`${this.API_URL}/users/${user.id}`, user)
      .pipe(
        catchError(error => {
          console.error('Error updating user:', error);
          throw error;
        })
      );
  }


  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/users/${id}`)
      .pipe(
        catchError(error => {
          console.error('Error deleting user:', error);
          throw error;
        })
      );
  }
}
