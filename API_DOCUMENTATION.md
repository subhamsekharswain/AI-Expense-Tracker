# API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication Endpoints

### Register User
- **Endpoint**: `POST /users/register`
- **Description**: Create a new user account
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
- **Response**: Redirects to login on success

### Login
- **Endpoint**: `POST /users/login`
- **Description**: Authenticate user with email and password
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**: Session created, redirects to dashboard

### Google OAuth
- **Endpoint**: `GET /auth/google`
- **Description**: Initiate Google OAuth authentication
- **Callback**: `GET /auth/google/callback`

### Facebook OAuth
- **Endpoint**: `GET /auth/facebook`
- **Description**: Initiate Facebook OAuth authentication
- **Callback**: `GET /auth/facebook/callback`

### Logout
- **Endpoint**: `GET /auth/logout`
- **Description**: Terminate user session
- **Response**: Redirects to home page

## User Endpoints

### Get User Profile
- **Endpoint**: `GET /users/profile`
- **Auth Required**: Yes
- **Response**:
```json
{
  "user": {
    "_id": "123456",
    "name": "John Doe",
    "email": "john@example.com",
    "budget": 20000,
    "avatar": "https://example.com/avatar.jpg"
  }
}
```

### Update User Profile
- **Endpoint**: `PUT /users/:id`
- **Auth Required**: Yes
- **Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "budget": 25000
}
```
- **Response**: Updated user object

### Delete User Account
- **Endpoint**: `DELETE /users/:id`
- **Auth Required**: Yes
- **Response**: Success message

## Record (Expense/Revenue) Endpoints

### Get All Records
- **Endpoint**: `GET /records`
- **Auth Required**: Yes
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `type`: 'expense' or 'revenue'
  - `category`: Category ID
  - `date`: Filter by date
- **Response**:
```json
{
  "records": [
    {
      "_id": "record123",
      "type": "expense",
      "name": "Grocery",
      "amount": 500,
      "date": "2024-05-01",
      "category": { "_id": "cat123", "name": "Food" },
      "merchant": "Walmart",
      "userId": "user123"
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 15,
    "pages": 4
  }
}
```

### Get Single Record
- **Endpoint**: `GET /records/:id`
- **Auth Required**: Yes
- **Response**: Record object

### Create Record
- **Endpoint**: `POST /records`
- **Auth Required**: Yes
- **Request Body**:
```json
{
  "type": "expense",
  "name": "Grocery Shopping",
  "amount": 500,
  "date": "2024-05-01",
  "categoryId": "cat123",
  "merchant": "Walmart"
}
```
- **Response**: Created record object

### Update Record
- **Endpoint**: `PUT /records/:id`
- **Auth Required**: Yes
- **Request Body**: Same as create
- **Response**: Updated record object

### Delete Record
- **Endpoint**: `DELETE /records/:id`
- **Auth Required**: Yes
- **Response**: Success message

## Category Endpoints

### Get All Categories
- **Endpoint**: `GET /categories`
- **Auth Required**: No
- **Query Parameters**:
  - `type`: 'expense' or 'revenue'
- **Response**:
```json
{
  "categories": [
    {
      "_id": "cat123",
      "type": "expense",
      "name": "Food",
      "icon": "🍔"
    }
  ]
}
```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message here"
}
```

### Common Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `409`: Conflict
- `500`: Internal Server Error

## Rate Limiting
- Not currently implemented

## Authentication
- Session-based authentication
- Passport.js with local, Google, and Facebook strategies
- Protected routes require valid session
