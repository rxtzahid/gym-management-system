# Gym Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication
- **POST** `/auth/register` - Register new user
- **POST** `/auth/login` - Login user
- **POST** `/auth/refresh-token` - Refresh JWT token

### Gyms
- **GET** `/gyms` - Get all gyms
- **GET** `/gyms/:id` - Get gym by ID
- **POST** `/gyms` - Create new gym (Auth required)
- **PUT** `/gyms/:id` - Update gym (Auth required)
- **DELETE** `/gyms/:id` - Delete gym (Auth required)

### Users
- **GET** `/users/profile` - Get current user profile (Auth required)
- **PUT** `/users/profile` - Update profile (Auth required)
- **POST** `/users/change-password` - Change password (Auth required)
- **GET** `/users` - Get all users

### Payments
- **POST** `/payments/initiate` - Initiate payment (Auth required)
- **POST** `/payments/verify` - Verify payment (Auth required)
- **GET** `/payments/history` - Get payment history (Auth required)

### Memberships
- **GET** `/memberships` - Get all memberships
- **GET** `/memberships/:id` - Get membership by ID
- **POST** `/memberships` - Create membership (Auth required)
- **PUT** `/memberships/:id` - Update membership (Auth required)
- **DELETE** `/memberships/:id` - Delete membership (Auth required)

### Admin
- **GET** `/admin/dashboard` - Get dashboard stats (Admin only)
- **GET** `/admin/reports` - Get reports (Admin only)

## Error Responses
All errors follow this format:
```json
{
  "message": "Error description",
  "status": 400
}
```

## Status Codes
- **200** - OK
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **500** - Internal Server Error
