import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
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
  private changePwdUrl = `${this.API_URL}/change-password`;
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
    localStorage.removeItem('currentUser');
    this.userSubject.next(null);
  }


public changePassword(currentPassword: string, newPassword: string): Observable<{ success: true; message: string }> {
  const currentUser = this.getCurrentUser();
  if (!currentUser?.email) {
    return throwError(() => new Error('User not logged in.'));
  }

  return this.http
    .post<{ message: string }>(this.changePwdUrl, {
      email: currentUser.email,
      currentPassword,
      newPassword
    })
    .pipe(
      map((res:any) => ({ success: true as const, message: res.message })),
      tap(() => this.refreshUser().subscribe()),
      catchError(err => {
        const msg = err.error?.message || 'CHANGE_PASSWORD.UPDATE_FAILED';
        return throwError(() => new Error(msg));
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
    // localStorage.setItem('currentUser', JSON.stringify(authResponse.user));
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
