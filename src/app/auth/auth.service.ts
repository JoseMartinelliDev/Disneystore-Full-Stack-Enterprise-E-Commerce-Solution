import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface UserDetails {
  id: number;
  name: string;
  username: string;
  role: string;
  cpf: string;
  address: any;
}

export interface AuthResponse {
  token: string;
  userDetails: UserDetails;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';
  private readonly TOKEN_KEY = 'disneyland_token';
  private readonly USER_KEY = 'disneyland_user';

  constructor(private http: HttpClient) { }

  register(requestPayload: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, requestPayload).pipe(
      tap(response => {
        this.saveToken(response.token);
        this.saveUser(response.userDetails);
      })
    );
  }

  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(
      tap(response => {
        this.saveToken(response.token);
        this.saveUser(response.userDetails);
      })
    );
  }

  private saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }
  
  private saveUser(user: UserDetails): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUserDetails(): UserDetails | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
  
  isAdmin(): boolean {
    const user = this.getUserDetails();
    return user ? user.role === 'ROLE_ADMIN' : false;
  }
  
  isUser(): boolean {
    const user = this.getUserDetails();
    return user ? user.role === 'ROLE_USER' : false;
  }
}