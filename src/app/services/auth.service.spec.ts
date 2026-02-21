import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from './auth.service';
import * as jwtDecodeModule from 'jwt-decode';

describe('AuthService', () => {
    let service: AuthService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule, RouterTestingModule],
            providers: [AuthService]
        });
        service = TestBed.inject(AuthService);
        localStorage.clear();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should return false for isAuthenticated when no token is present', () => {
        expect(service.isAuthenticated()).toBeFalse();
    });

    it('should return true for isAuthenticated when a valid token is present', () => {
        const mockToken = 'valid.token.here';
        localStorage.setItem('auth_token', mockToken);

        // Spy on jwtDecode to return a non-expired expiration date
        const futureDate = Math.floor(Date.now() / 1000) + 3600;
        spyOn(jwtDecodeModule, 'jwtDecode').and.returnValue({ exp: futureDate } as any);

        expect(service.isAuthenticated()).toBeTrue();
    });

    it('should return false and logout for isAuthenticated when token is expired', () => {
        const mockToken = 'expired.token.here';
        localStorage.setItem('auth_token', mockToken);

        // Spy on jwtDecode to return a past expiration date
        const pastDate = Math.floor(Date.now() / 1000) - 3600;
        spyOn(jwtDecodeModule, 'jwtDecode').and.returnValue({ exp: pastDate } as any);
        const logoutSpy = spyOn(service, 'logout');

        expect(service.isAuthenticated()).toBeFalse();
        expect(logoutSpy).toHaveBeenCalled();
    });
});
