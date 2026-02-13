# SyncAll Backend Server

A production-ready Node.js/Express backend server for the SyncAll productivity application.

## Tech Stack

- **Node.js** with **TypeScript**
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Request validation

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn

## Installation

1. Navigate to the server directory:
```bash
cd syncall-server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root of `syncall-server` directory:
```bash
cp env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (free tier is fine)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database user password
8. Replace `<dbname>` with `syncall` (or your preferred database name)
9. Add your IP address to the whitelist (or use 0.0.0.0/0 for development)

Example connection string format:
```
mongodb+srv://username:password@cluster.mongodb.net/syncall?retryWrites=true&w=majority
```

## Running the Server

### Development Mode
```bash
npm run dev
```

The server will start on `http://localhost:5000` (or your configured PORT)

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### Authentication Routes

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile (Protected)
```
GET /api/auth/profile
Authorization: Bearer <token>
```

### Event Routes (All Protected)

#### Create Event
```
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Team Meeting",
  "description": "Weekly team sync",
  "category": "Work",
  "location": "Conference Room A",
  "date": "2024-01-15T10:00:00.000Z",
  "reminderTime": "2024-01-15T09:55:00.000Z"
}
```

#### Get All Events
```
GET /api/events
Authorization: Bearer <token>

Query Parameters (optional):
- category: School | Work | Personal
- status: Pending | Completed
- startDate: ISO date string
- endDate: ISO date string
```

#### Get Event by ID
```
GET /api/events/:id
Authorization: Bearer <token>
```

#### Update Event
```
PUT /api/events/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "status": "Completed"
}
```

#### Delete Event
```
DELETE /api/events/:id
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## Project Structure

```
syncall-server/
├── src/
│   ├── config/
│   │   └── database.ts          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.ts    # Auth logic
│   │   └── eventController.ts   # Event CRUD logic
│   ├── middleware/
│   │   ├── auth.ts              # JWT authentication
│   │   └── errorHandler.ts      # Global error handler
│   ├── models/
│   │   ├── User.ts              # User model
│   │   └── Event.ts              # Event model
│   ├── routes/
│   │   ├── authRoutes.ts        # Auth routes
│   │   └── eventRoutes.ts       # Event routes
│   ├── utils/
│   │   └── generateToken.ts     # JWT token generation
│   └── server.ts                # Express app setup
├── package.json
├── tsconfig.json
└── .env
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port number | No (default: 5000) |
| MONGODB_URI | MongoDB connection string | Yes |
| JWT_SECRET | Secret key for JWT tokens | Yes |
| NODE_ENV | Environment (development/production) | No |

## Error Handling

The server includes centralized error handling middleware that:
- Handles validation errors
- Handles MongoDB errors (duplicate keys, cast errors)
- Handles JWT errors
- Returns appropriate HTTP status codes
- Provides error messages in development mode

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Input validation with express-validator
- Protected routes with authentication middleware
- CORS enabled for cross-origin requests

## Testing with Postman

### Example: Register User

1. Create a new POST request to `http://localhost:5000/api/auth/register`
2. Set Headers:
   - `Content-Type: application/json`
3. Set Body (raw JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123"
}
```
4. Send request
5. Copy the `token` from response

### Example: Create Event

1. Create a new POST request to `http://localhost:5000/api/events`
2. Set Headers:
   - `Content-Type: application/json`
   - `Authorization: Bearer <your_token_here>`
3. Set Body (raw JSON):
```json
{
  "title": "Test Event",
  "description": "This is a test event",
  "category": "Personal",
  "location": "Home",
  "date": "2024-12-31T12:00:00.000Z"
}
```
4. Send request

## Troubleshooting

### Connection Issues
- Verify MongoDB connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure MongoDB cluster is running

### Authentication Issues
- Verify JWT_SECRET is set in .env
- Check token is being sent in Authorization header
- Ensure token hasn't expired (30 days default)

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

## License

ISC
