# API Documentation

## Authentication API

### POST /api/auth/login

Authenticates a user with email and password.

#### Request Body

```json
{
  "email": "string",
  "password": "string", 
  "rememberMe": "boolean"
}
```

#### Validation Rules

- **email**: Required, must be valid email format
- **password**: Required, minimum 6 characters
- **rememberMe**: Optional boolean, defaults to false

#### Success Response (200)

```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "test@example.com",
    "name": "Test User"
  },
  "token": "base64-encoded-token",
  "rememberMe": false
}
```

#### Error Responses

**400 Bad Request** - Validation errors:
```json
{
  "error": "Email and password are required"
}
```

```json
{
  "error": "Invalid email format"
}
```

```json
{
  "error": "Password must be at least 6 characters"
}
```

**401 Unauthorized** - Invalid credentials:
```json
{
  "error": "Invalid email or password"
}
```

**405 Method Not Allowed** - Wrong HTTP method:
```json
{
  "error": "Method not allowed"
}
```

**500 Internal Server Error** - Server error:
```json
{
  "error": "Internal server error"
}
```

#### Authentication Cookie

The API sets an `auth-token` HTTP-only cookie:
- If `rememberMe` is true: Cookie expires in 30 days
- If `rememberMe` is false: Session cookie (expires when browser closes)

#### Demo Users

The following test accounts are available:

| Email | Password | Name | ID |
|-------|----------|------|-----|
| test@example.com | password123 | Test User | 1 |
| admin@example.com | admin123 | Admin User | 2 |
| user@example.com | user123 | Regular User | 3 |

#### Example Usage

```javascript
// Login request
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123',
    rememberMe: true
  }),
});

const data = await response.json();

if (response.ok && data.success) {
  console.log('Login successful:', data.user);
  console.log('Token:', data.token);
} else {
  console.error('Login failed:', data.error);
}
```

#### Testing

Run API tests with:
```bash
# API-only tests
npx playwright test tests/api.login.spec.ts

# Integration tests (UI + API)
npx playwright test tests/login.integration.spec.ts

# All login tests
npx playwright test tests/login*
```

#### Security Notes

- Passwords are stored in plain text for demo purposes only
- In production, use proper password hashing (bcrypt, argon2, etc.)
- Implement rate limiting to prevent brute force attacks
- Use proper JWT tokens with expiration and refresh mechanisms
- Enable HTTPS in production
- Consider implementing CSRF protection
