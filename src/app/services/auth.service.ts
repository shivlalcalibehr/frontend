import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, AuthResponse, LoginRequest, RegisterRequest, UserResponse } from '../models/auth.models';
import { API_CONFIG } from './api.config';
import { Observable, tap } from 'rxjs';
import { TokenService } from './token.service';

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private readonly apiUrl = API_CONFIG.baseUrl;

    constructor(private http:HttpClient, private tokenService:TokenService){}

    register(data: RegisterRequest): Observable<AuthResponse> {
      return this.http.post<AuthResponse>(
        `${this.apiUrl}/register`,
        data
      ).pipe(tap((res)=> this.tokenService.setToken(res.access_token)));
    }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data
    ).pipe(tap((res)=> this.tokenService.setToken(res.access_token)));
  }

  getUser(): Observable<UserResponse> {
    return this.http.get<UserResponse>(
      `${this.apiUrl}/me`
    );
  }

  logout(): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.apiUrl}/logout`,
      {}
    ).pipe(tap(()=> this.tokenService.removeToken()));
  }
}
