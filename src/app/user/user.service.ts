import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthResponse } from '../auth/auth.service';
export type UpdateProfileRequest = any;

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'http://localhost:8080/api/profile';

  constructor(private http: HttpClient) { }
  getMyProfile(): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(`${this.baseUrl}/me`);
  }
  updateMyProfile(requestPayload: UpdateProfileRequest): Observable<AuthResponse> {
    return this.http.put<AuthResponse>(`${this.baseUrl}/me`, requestPayload);
  }
}