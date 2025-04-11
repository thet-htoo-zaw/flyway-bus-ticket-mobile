import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';
import { environment } from 'src/environments/environment';
import { AuthResponse } from '../models/auth-response.models';
import { JwtPayload } from '../models/jwt-payload.models';
import { User } from '../models/user.models';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private API_URL = environment.apiUrl;
  private loginUrl = `${this.API_URL}/login`;
  private registerUrl = `${this.API_URL}/register`;
  public tokenKey: string = 'authToken';

  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  constructor(
    private http: HttpClient,
    private userService: UserService
  ) {
    const token = localStorage.getItem(this.tokenKey);
    if (token) {
      this.initUserFromToken(token);
    }
  }

  login(credentials: { email?: string; phone?: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.loginUrl, credentials)
      .pipe(
        tap((response: AuthResponse) => this.setSession(response)),
        catchError(error => {
          console.error("Error logging in", error);
          return throwError(error);
        })
      );
  }
  register(userData: { email: string, password: string, name: string, phone: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.registerUrl, userData)
      .pipe(
        tap((response: AuthResponse) => this.setSession(response)),
        catchError(error => {
          console.error("Error registering user", error);
          return throwError(error);
        })
      );
  }
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.userSubject.next(null);
  }


  // changePassword(oldPassword: string, newPassword: string): Observable<{ success: boolean; message?: string }> {
  //   const currentUser = this.getCurrentUser();
  //   console.log("Current User Password In auth Service",currentUser?.password);
  //   if (!currentUser) {
  //     return throwError({ error: 'User not logged in' });
  //   }
  //   if (currentUser.password !== oldPassword) {
  //     return throwError({ error: 'Incorrect old password' });
  //   }
  //   const updatedUser: User = { ...currentUser, password: newPassword };
  //   return this.userService.updateUser(updatedUser).pipe(
  //     tap((user: User) => {
  //       this.userSubject.next(user);
  //     }),
  //     switchMap(() => of({ success: true }))
  //   );
  // }

  public changePassword(currentPassword: string, newPassword: string): Observable<any> {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return of(null);
    }

    // Call your backend to change the password
    return this.http.post(`${this.API_URL}/change-password`, {
      email: currentUser.email,
      currentPassword: currentPassword,
      newPassword: newPassword
    }).pipe(
      tap(() => {
        // After changing the password, refresh the user data
        this.refreshUser().subscribe();
      }),
      catchError((error) => {
        console.error("Error changing password", error);
        return of(null);
      })
    );
  }



  deleteAccount(userId: number): Observable<any>{
    return this.userService.deleteUser(userId).pipe(
      tap(() => {
        this.logout();
    })
  );
  }


  private setSession(authResponse: AuthResponse): void {
    localStorage.setItem(this.tokenKey, authResponse.accessToken);
    this.initUserFromToken(authResponse.accessToken);
  }

  private initUserFromToken(token: string): void {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      if (this.isTokenExpired(decoded)) {
        console.error("Token expired");
        this.logout();
        return;
      }
      const basicUser: User = {
        id: Number(decoded.sub),
        email: decoded.email,
        name: decoded.name || '',
        phone: decoded.phone || '',
        gender: decoded.gender || 'male',
        nationality: decoded.nationality,
        password: decoded.password
      };

      this.userService.getUserById(basicUser.id).subscribe({
        next: (fullUser: User | null) => {
          if (fullUser) {
            this.userSubject.next(fullUser);
          } else {
            this.userSubject.next(basicUser);
          }
        },
        error: (error) => {
          console.error("Error fetching full user data", error);
          this.userSubject.next(basicUser);
        }
      });
    } catch (error) {
      console.error("Error decoding token", error);
      this.logout();
    }
  }
  



  private isTokenExpired(decoded: JwtPayload): boolean {
    return decoded.exp * 1000 < Date.now();
  }

  public getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  public refreshUser(): Observable<User | null> {
    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.id) {
      return this.userService.getUserById(currentUser.id).pipe(
        tap((user) => {
          if (user) {
            this.userSubject.next(user);
          }
        }),
        catchError((error) => {
          console.error("Error refreshing user", error);
          return of(null);
        })
      );
    }
    return of(null);
  }
}
