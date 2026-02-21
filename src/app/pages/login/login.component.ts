import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LoginRequest } from '../../models/login-request.model';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    loginForm: FormGroup;
    errorMessage: string = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required]],
            rememberMe: [false]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.errorMessage = '';
            const { email, password } = this.loginForm.value;
            const loginData: LoginRequest = { email, password };

            this.authService.login(loginData).subscribe({
                next: (response) => {
                    console.log('Login successful', response);
                    this.router.navigate(['/dashboard']);
                },
                error: (error) => {
                    console.error('Login error', error);
                    if (typeof error.error === 'string') {
                        this.errorMessage = error.error;
                    } else {
                        this.errorMessage = error.error?.message || error.error?.error || 'Login failed. Please check your credentials.';
                    }
                }
            });
        }
    }
}
