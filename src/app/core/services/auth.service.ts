import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject,Observable,of,throwError} from 'rxjs';
import {catchError,map, tap
} from 'rxjs/operators';
import {jwtDecode} from 'jwt-decode';

import { environment } from 'src/environments/environment';
import { AuthResponse } from '../models/auth-response.models';
import { JwtPayload } from '../models/jwt-payload.models';
import { User } from '../models/user.models';
import { UserService } from './user.service';
import { Credentials } from '../models/credentials.model';



@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = environment.apiUrl;
  private readonly TOKEN_KEY = 'authToken';
  private readonly endpoints = {
    login: `${this.API}/login`,
    register: `${this.API}/register`,
    changePwd: `${this.API}/change-password`
  };

  private tokenExpiry = 0;
  private userSub = new BehaviorSubject<User | null>(null);
  public user$ = this.userSub.asObservable();

  constructor(
    private http: HttpClient,
    private userService: UserService
  ) {}

  // ─── Public API ─────────────────────────────────────────────────────────────

  /**
   * Call on app startup to restore session from any saved token
   */
  public initializeFromToken(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) {
      return;
    }
    this.extractExpiry(token);
    if (Date.now() >= this.tokenExpiry) {
      this.logout();
      return;
    }
    this.fetchUserFromToken(token);
  }

  /** True if there's a valid, unexpired token */
  public isLoggedIn(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return !!token && Date.now() < this.tokenExpiry;
  }

  /** Returns current user snapshot */
  public getCurrentUser(): User | null {
    return this.userSub.value;
  }

  /** Clear everything */
  public logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.userSub.next(null);
  }

  /** Login via email or phone */
  public login(credentials: Credentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.endpoints.login, credentials).pipe(
      tap(res => this.handleNewToken(res.accessToken)),
      catchError(err => throwError(() => err))
    );
  }

  /** Register & auto-login */
  public register(data: { email: string; password: string; name: string; phone: string; }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.endpoints.register, data).pipe(
      tap(res => this.handleNewToken(res.accessToken)),
      catchError(err => throwError(() => err))
    );
  }

  /** Change password; leaves user data as-is */
  public changePassword(currentPassword: string, newPassword: string): Observable<{ success: true; message: string }> {
    const user = this.getCurrentUser();
    if (!user?.email) {
      return throwError(() => new Error('User not logged in.'));
    }
    return this.http.post<{ message: string }>(
      this.endpoints.changePwd,
      { email: user.email, currentPassword, newPassword }
    ).pipe(
      map(res => ({ success: true as const, message: res.message })),
      catchError(err => {
        const msg = err.error?.message || 'CHANGE_PASSWORD.UPDATE_FAILED';
        return throwError(() => new Error(msg));
      })
    );
  }

  /** Delete account and logout */
  public deleteAccount(userId: number): Observable<void> {
    return this.userService.deleteUser(userId).pipe(
      tap(() => this.logout()),
      map(() => void 0),
      catchError(err => throwError(() => err))
    );
  }

  // ─── Internal Helpers ──────────────────────────────────────────────────────

  /** Handle a new token on login/register */
  private handleNewToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    this.extractExpiry(token);
    this.fetchUserFromToken(token);
  }

  /** Decode JWT, store expiry (ms) */
  private extractExpiry(token: string): void {
    try {
      const { exp } = jwtDecode<JwtPayload>(token);
      this.tokenExpiry = exp * 1000;
    } catch {
      this.tokenExpiry = 0;
    }
  }

  /** Decode `sub`, load full user, push to `userSub` */
  private fetchUserFromToken(token: string): void {
    let userId: number;
    try {
      userId = Number(jwtDecode<JwtPayload>(token).sub);
    } catch {
      return this.logout();
    }
    this.userService.getUserById(userId)
      .pipe(catchError(() => of(null)))
      .subscribe(user => this.userSub.next(user));
  }
}
