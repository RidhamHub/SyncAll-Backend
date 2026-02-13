# Postman API Testing Examples

This document provides ready-to-use Postman requests for testing the SyncAll API.

## Setup

1. Import these requests into Postman
2. Set the base URL: `http://localhost:5000/api`
3. For protected routes, first register/login to get a token
4. Copy the token from the response
5. Add token to Authorization header: `Bearer <token>`

## Authentication

### 1. Register User

**Request:**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

### 2. Login

**Request:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

### 3. Get Profile (Protected)

**Request:**
```
GET http://localhost:5000/api/auth/profile
Authorization: Bearer <your_token_here>
```

**Expected Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Events

### 4. Create Event (Protected)

**Request:**
```
POST http://localhost:5000/api/events
Authorization: Bearer <your_token_here>
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "title": "Team Meeting",
  "description": "Weekly team sync meeting",
  "category": "Work",
  "location": "Conference Room A",
  "date": "2024-12-31T10:00:00.000Z",
  "reminderTime": "2024-12-31T09:55:00.000Z"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "event": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Team Meeting",
    "description": "Weekly team sync meeting",
    "category": "Work",
    "location": "Conference Room A",
    "date": "2024-12-31T10:00:00.000Z",
    "reminderTime": "2024-12-31T09:55:00.000Z",
    "status": "Pending",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 5. Get All Events (Protected)

**Request:**
```
GET http://localhost:5000/api/events
Authorization: Bearer <your_token_here>
```

**Query Parameters (Optional):**
- `category`: School | Work | Personal
- `status`: Pending | Completed
- `startDate`: ISO date string (e.g., 2024-01-01T00:00:00.000Z)
- `endDate`: ISO date string (e.g., 2024-12-31T23:59:59.000Z)

**Example with filters:**
```
GET http://localhost:5000/api/events?category=Work&status=Pending
Authorization: Bearer <your_token_here>
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 2,
  "events": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "title": "Team Meeting",
      "category": "Work",
      "date": "2024-12-31T10:00:00.000Z",
      "status": "Pending"
    }
  ]
}
```

### 6. Get Event by ID (Protected)

**Request:**
```
GET http://localhost:5000/api/events/507f1f77bcf86cd799439012
Authorization: Bearer <your_token_here>
```

**Expected Response (200):**
```json
{
  "success": true,
  "event": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Team Meeting",
    "description": "Weekly team sync meeting",
    "category": "Work",
    "location": "Conference Room A",
    "date": "2024-12-31T10:00:00.000Z",
    "status": "Pending"
  }
}
```

### 7. Update Event (Protected)

**Request:**
```
PUT http://localhost:5000/api/events/507f1f77bcf86cd799439012
Authorization: Bearer <your_token_here>
Content-Type: application/json
```

**Body (raw JSON) - All fields optional:**
```json
{
  "title": "Updated Team Meeting",
  "status": "Completed",
  "description": "Updated description"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "event": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Updated Team Meeting",
    "status": "Completed",
    "description": "Updated description"
  }
}
```

### 8. Delete Event (Protected)

**Request:**
```
DELETE http://localhost:5000/api/events/507f1f77bcf86cd799439012
Authorization: Bearer <your_token_here>
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

## Error Examples

### Invalid Credentials (401)
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Validation Error (400)
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "No token, authorization denied"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Event not found"
}
```

## Postman Environment Variables

Create a Postman environment with:

- `base_url`: `http://localhost:5000/api`
- `token`: (will be set after login)

Then use in requests:
- URL: `{{base_url}}/auth/login`
- Authorization: `Bearer {{token}}`

## Testing Workflow

1. **Register** a new user → Save token
2. **Login** with credentials → Save token
3. **Get Profile** to verify token works
4. **Create Event** → Save event ID
5. **Get All Events** to see your events
6. **Get Event by ID** using saved ID
7. **Update Event** to change status or details
8. **Delete Event** to remove it

## Date Format

All dates should be in ISO 8601 format:
```
2024-12-31T10:00:00.000Z
```

Use online converters or JavaScript:
```javascript
new Date().toISOString()
```
