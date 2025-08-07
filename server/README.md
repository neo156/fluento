# Fluento Backend Server

This is the backend server for the Fluento language learning app.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup

You have two options for the database:

#### Option A: MongoDB Atlas (Recommended - Free Cloud Database)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Create a `.env` file in the server directory with:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your-secret-jwt-key
PORT=5001
```

#### Option B: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. The server will connect to `mongodb://127.0.0.1:27017/fluento`

### 3. Start the Server
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

### 4. Test the Server
```bash
node test-server.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify` - Verify JWT token
- `PUT /api/auth/progress` - Update user progress

### Health Check
- `GET /api/health` - Server health status

## Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your-secret-jwt-key
NODE_ENV=development
```

## Troubleshooting

### MongoDB Connection Issues
- Make sure MongoDB is running (if using local)
- Check your connection string (if using Atlas)
- Ensure network connectivity

### CORS Issues
- The server is configured to accept requests from:
  - `http://localhost:3000`
  - `http://localhost:19006`
  - `exp://localhost:19000`

### Common Errors
- **"MongoDB connection error"**: Check your database connection
- **"Registration failed"**: Check if user already exists
- **"Invalid email or password"**: Verify login credentials 