import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RegisterRequest } from '../../models/register-request.model';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    registerForm: FormGroup;
    errorMessage: string = '';
    successMessage: string = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            fullName: ['', [Validators.required]],
            email: ['', [Validators.required, Validators.email]],
            phone: [''],
            birthDate: [''],
            password: ['', [Validators.required, Validators.minLength(8)]],
            terms: [false, [Validators.requiredTrue]]
        });
    }

    onSubmit(): void {
        if (this.registerForm.valid) {
            this.errorMessage = '';
            this.successMessage = '';

            // Extract only the fields expected by the backend
            const { fullName, email, password } = this.registerForm.value;
            const registerData: RegisterRequest = {
                fullName,
                email,
                password,
                role: 'VISITOR' // Default role
            };

            this.authService.register(registerData).subscribe({
                next: (response) => {
                    console.log('Registration successful', response);
                    this.successMessage = 'Account created successfully! Redirecting to login...';
                    setTimeout(() => {
                        this.router.navigate(['/login']);
                    }, 2000);
                },
                error: (error) => {
                    console.error('Registration error', error);
                    // Handle both JSON and string error responses
                    if (error.status === 0) {
                        this.errorMessage = 'Could not connect to the server. Please check if your backend is running on port 8081.';
                    } else if (typeof error.error === 'string') {
                        this.errorMessage = error.error;
                    } else {
                        this.errorMessage = error.error?.message || error.error?.error || 'Registration failed. Please try again.';
                    }
                }
            });
        } else {
            this.errorMessage = 'Please fill in all required fields and accept the terms.';
        }
    }
}
