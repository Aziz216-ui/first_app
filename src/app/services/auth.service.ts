import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RegisterRequest } from '../models/register-request.model';
import { LoginRequest } from '../models/login-request.model';
import { AuthResponse } from '../models/auth-response.model';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly AUTH_TOKEN_KEY = 'auth_token';
    private readonly BASE_URL = 'http://localhost:8081/springsecurity/auth';

    constructor(private http: HttpClient, private router: Router) { }

    register(request: RegisterRequest): Observable<string> {
        return this.http.post(`${this.BASE_URL}/register`, request, { responseType: 'text' });
    }

    login(request: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.BASE_URL}/login`, request).pipe(
            tap((response: AuthResponse) => {
                if (response && response.token) {
                    localStorage.setItem(this.AUTH_TOKEN_KEY, response.token);
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.AUTH_TOKEN_KEY);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return localStorage.getItem(this.AUTH_TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        const token = this.getToken();
        if (!token) {
            return false;
        }

        try {
            const decoded: any = jwtDecode(token);
            const currentTime = Math.floor(Date.now() / 1000);

            if (decoded.exp && decoded.exp < currentTime) {
                this.logout();
                return false;
            }
            return true;
        } catch (error) {
            return false;
        }
    }

    getUserRole(): string | null {
        const token = this.getToken();
        if (!token) return null;

        try {
            const decoded: any = jwtDecode(token);
            let role = decoded.role || null;

            if (role && role.startsWith('ROLE_')) {
                role = role.substring(5);
            }
            return role;
        } catch (error) {
            return null;
        }
    }
}
