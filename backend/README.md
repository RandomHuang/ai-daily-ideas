# AI Daily Ideas - Backend

Backend API for AI Daily Ideas platform built with Node.js, Express, Prisma, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL database
- GitHub OAuth credentials
- Google OAuth credentials (optional)

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

### Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations (create database schema)
npx prisma migrate dev

# Open Prisma Studio (optional)
npx prisma studio
```

### Development

```bash
npm run dev
```

Server will start on `http://localhost:3000`

### Production

```bash
npm run build
npm start
```

## 📚 API Documentation

### Authentication

#### GET `/api/auth/github`
Initiate GitHub OAuth flow

#### GET `/api/auth/github/callback`
GitHub OAuth callback handler

#### GET `/api/auth/google`
Initiate Google OAuth flow

#### GET `/api/auth/google/callback`
Google OAuth callback handler

#### GET `/api/auth/me`
Get current authenticated user

### Ideas

#### GET `/api/ideas`
Get all ideas with pagination

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `category` (string): Filter by category

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

#### GET `/api/ideas/:id`
Get a single idea by ID

**Response:**
```json
{
  "id": "...",
  "title": "...",
  "description": "...",
  "category": "...",
  "tags": [],
  "upvotes": 0,
  "user": {
    "id": "...",
    "name": "...",
    "avatar": "..."
  },
  "createdAt": "...",
  "updatedAt": "..."
}
```

#### POST `/api/ideas`
Create a new idea (requires authentication)

**Body:**
```json
{
  "title": "AI-powered code review",
  "description": "Use AI to automatically review pull requests",
  "category": "Development",
  "tags": ["ai", "code-review", "automation"],
  "userId": "user-id"
}
```

#### POST `/api/ideas/:id/upvote`
Upvote an idea

#### DELETE `/api/ideas/:id`
Delete an idea (requires authentication)

### Health Check

#### GET `/health`
Check server health status

## 🗄️ Database Schema

### User
- `id`: UUID (primary key)
- `email`: String (unique)
- `name`: String (optional)
- `avatar`: String (optional)
- `provider`: String ('github' or 'google')
- `providerId`: String (unique)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Idea
- `id`: UUID (primary key)
- `title`: String
- `description`: String
- `category`: String (optional)
- `tags`: String[]
- `userId`: String (foreign key)
- `upvotes`: Int (default: 0)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## 🔐 OAuth Setup

### GitHub OAuth
1. Go to GitHub Settings > Developer Settings > OAuth Apps
2. Create new OAuth App
3. Set callback URL: `YOUR_FRONTEND_URL/api/auth/github/callback`
4. Copy Client ID and Client Secret to `.env`

### Google OAuth
1. Go to Google Cloud Console > APIs & Services > Credentials
2. Create new OAuth 2.0 Client ID
3. Set authorized redirect URI: `YOUR_FRONTEND_URL/api/auth/google/callback`
4. Copy Client ID and Client Secret to `.env`

## 📦 Deployment

This backend is designed to be deployed on Zeabur:

1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

See deployment guide in root README.

## 📝 License

ISC
