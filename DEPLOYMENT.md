# Deployment Guide - Zeabur

This guide covers deploying AI Daily Ideas to Zeabur (free tier).

## 📋 Prerequisites

- Zeabur account (free at https://zeabur.com)
- GitHub account
- PostgreSQL database (Zeabur provides free PostgreSQL)

## 🗄️ Database Setup

### 1. Create PostgreSQL on Zeabur

1. Go to Zeabur dashboard
2. Click "New Service"
3. Select "Database" → "PostgreSQL"
4. Choose free tier
5. Note the connection string

### 2. Database Schema

After deploying the backend, run migrations:

```bash
npx prisma migrate deploy
```

Or enable auto-migration in Zeabur deployment settings.

## 🔧 Backend Deployment

### 1. Connect Repository

1. In Zeabur, click "New Service"
2. Select "GitHub"
3. Choose `ai-daily-ideas-backend` repository
4. Enable auto-deploy

### 2. Environment Variables

Set these environment variables in Zeabur:

```bash
# Database
DATABASE_URL=postgresql://user:password@host:5432/database?schema=public

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Frontend URL (your Zeabur frontend URL)
FRONTEND_URL=https://ai-daily-ideas-frontend.zeabur.app

# Port (Zeabur sets this automatically)
PORT=3000
```

### 3. Build & Deploy Settings

- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Node Version:** 20
- **Root Directory:** `/` (default)

### 4. Deploy

Click "Deploy" and wait for the build to complete.

Note your backend URL: `https://ai-daily-ideas-backend.zeabur.app`

## 🎨 Frontend Deployment

### 1. Connect Repository

1. In Zeabur, click "New Service"
2. Select "GitHub"
3. Choose `ai-daily-ideas-frontend` repository
4. Enable auto-deploy

### 2. Environment Variables

```bash
# Backend API URL
VITE_API_URL=https://ai-daily-ideas-backend.zeabur.app
```

### 3. Build & Deploy Settings

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node Version:** 20
- **Install Command:** `npm install`

### 4. Deploy

Click "Deploy" and wait for the build to complete.

Note your frontend URL: `https://ai-daily-ideas-frontend.zeabur.app`

## 🔐 Update OAuth Callback URLs

After deployment, update your OAuth callback URLs:

### GitHub OAuth
```
https://ai-daily-ideas-frontend.zeabur.app/api/auth/github/callback
```

### Google OAuth
```
https://ai-daily-ideas-frontend.zeabur.app/api/auth/google/callback
```

Update these in:
1. GitHub Developer Settings
2. Google Cloud Console
3. Backend environment variables (FRONTEND_URL)

## 🔄 CI/CD

Zeabur automatically deploys on every push to the main branch.

### Deployment Flow

1. Push code to GitHub
2. Zeabur detects changes
3. Automatic build starts
4. If build succeeds, new version deploys
5. If build fails, previous version remains active

## 📊 Monitoring

### Backend Logs

View logs in Zeabur dashboard → Backend Service → Logs

### Frontend Analytics

Consider adding:
- Google Analytics
- Vercel Analytics (if migrating)
- Custom error tracking (Sentry)

## 🔒 Security Checklist

- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS (automatic on Zeabur)
- [ ] Set secure CORS origins
- [ ] Use environment variables for secrets
- [ ] Enable database backups
- [ ] Review OAuth scopes (minimal permissions)

## 💰 Cost Estimate

**Zeabur Free Tier:**
- PostgreSQL: Free (1 GB storage)
- Backend Service: Free (512 MB RAM)
- Frontend Service: Free (static site)

**Total: $0/month** 🎉

## 🐛 Troubleshooting

### Build Fails

1. Check Node version compatibility
2. Review build logs in Zeabur dashboard
3. Test build locally: `npm run build`

### Database Connection Error

1. Verify DATABASE_URL format
2. Check PostgreSQL service is running
3. Ensure network access is allowed

### OAuth Not Working

1. Verify callback URLs match exactly
2. Check Client ID and Secret are correct
3. Ensure FRONTEND_URL is set correctly

## 📚 Resources

- [Zeabur Documentation](https://docs.zeabur.com)
- [Prisma Deployment Guide](https://www.prisma.io/docs/guides/deployment/deploy-to-zeabur)
- [Node.js on Zeabur](https://docs.zeabur.com/deploy/nodejs)

---

**Need help?** Open an issue on GitHub or contact @RandomHuang
