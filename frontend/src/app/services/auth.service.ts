import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private tokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

  constructor(private _http: HttpClient) {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.tokenSubject.next(token);
    }
  }

  login(loginData: { email: string; password: string }): Observable<{ accessToken: string }> {
    return this._http.post<{ accessToken: string }>(`${this.apiUrl}/user/login`, loginData).pipe(
      tap((res) => {
        const token = res.accessToken;
        if (token) {
          localStorage.setItem('accessToken', token);
          this.tokenSubject.next(token);
        }
      })
    );
  }

  signUp(userData: { name: string; email: string; password: string }): Observable<any> {
    return this._http.post(`${this.apiUrl}/user`, userData);
  }

  getAccessToken(): Observable<string | null> {
    return this.tokenSubject.asObservable();
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  logout(): void {
    this.tokenSubject.next(null);
    localStorage.removeItem('accessToken');
  }

  isAuthenticated(): boolean {
    return this.tokenSubject.value !== null;
  }

  decodeAccessToken(): any {
    const token = this.tokenSubject.value;
    if (token) {
      return jwtDecode<any>(token);
    }
    return null;
  }

  getUserInfo(): { userId: string; userName: string; userType: string } | null {
    return this.decodeAccessToken();
  }

  isAdmin(): boolean {
    const userInfo = this.getUserInfo();
    return userInfo?.userType === 'Admin';
  }
}

