# Angular JWT Authentication Integration

This project implements JWT-based authentication with an Angular frontend and a Spring Boot backend.

## Prerequisites
- Node.js & Angular CLI
- Spring Boot Backend running at `http://localhost:8081/springsecurity`

## Installation

1. **Install dependencies**:
   ```bash
   npm install jwt-decode
   ```

2. **Run Backend**:
   (In your backend directory)
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

3. **Run Frontend**:
   ```bash
   ng serve --open
   ```

## Authentication Details
- **Token Key**: `auth_token` (stored in LocalStorage)
- **Role Normalization**: roles like `ROLE_ADMIN` are normalized to `ADMIN`.
- **Protected Routes**:
  - `/dashboard`: Requires authentication.
  - `/ajout`: Requires authentication + `ADMIN` role.
  - `/list`: Requires authentication.

## API Endpoints (Backend)
- `POST /springsecurity/auth/register`: Register a new user.
- `POST /springsecurity/auth/login`: Login and receive JWT.

## Testing with curl

### 1. Register a user
```bash
curl -X POST http://localhost:8081/springsecurity/auth/register \
     -H "Content-Type: application/json" \
     -d '{"fullName":"John Doe", "email":"john@example.com", "password":"password123", "role":"VISITOR"}'
```

### 2. Login
```bash
curl -X POST http://localhost:8081/springsecurity/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"john@example.com", "password":"password123"}'
```
*Note: Copy the `token` from the response.*

### 3. Access a protected resource
```bash
curl -X GET http://localhost:8081/springsecurity/some-protected-endpoint \
     -H "Authorization: Bearer <YOUR_TOKEN_HERE>"
```

## Implementation Notes
- **Interceptors**: `AuthInterceptor` adds the JWT to every request except login/register.
- **Guards**: `AuthGuard` protects routes and checks user roles.
- **Service**: `AuthService` manages token storage, authentication state, and role extraction.
