# AI Daily Ideas 🤖

**Daily AI ideas with open implementation community**

Discover what AI can do today! Share, explore, and build AI-powered ideas together.

![AI Daily Ideas](https://img.shields.io/badge/Status-In%20Development-blue)
![License](https://img.shields.io/badge/License-ISC-green)

## 🌟 Features

- **Discover Ideas** - Browse curated AI project ideas from the community
- **Share Your Ideas** - Submit your own AI project concepts
- **Upvote System** - Vote for the best ideas
- **Multi-language** - English and Chinese support
- **OAuth Authentication** - Login with GitHub or Google
- **Open Implementation** - Turn ideas into reality together

## 🏗️ Architecture

### Monorepo Structure

```
ai-daily-ideas/
├── backend/          # Node.js + Express + Prisma + PostgreSQL
├── frontend/         # React + TypeScript + Vite + Tailwind CSS
└── README.md
```

### Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)
- i18next (internationalization)
- React Router

**Backend:**
- Node.js 20 + Express
- Prisma ORM
- PostgreSQL
- Passport.js (OAuth)
- JWT authentication

**Deployment:**
- Zeabur (free tier)
- GitHub Actions (CI/CD)

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- GitHub OAuth credentials
- Google OAuth credentials (optional)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npx prisma generate
npx prisma migrate dev
npm run dev
```

Server runs on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Application runs on `http://localhost:5173`

## 📚 Documentation

- [Backend API Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)
- [Deployment Guide](DEPLOYMENT.md)

## 🔐 OAuth Setup

### GitHub OAuth

1. Go to GitHub Settings → Developer Settings → OAuth Apps
2. Create new OAuth App
3. Set callback URL: `http://localhost:5173/api/auth/github/callback`
4. Copy Client ID and Client Secret to backend `.env`

### Google OAuth

1. Go to Google Cloud Console → APIs & Services → Credentials
2. Create OAuth 2.0 Client ID
3. Set redirect URI: `http://localhost:5173/api/auth/google/callback`
4. Copy Client ID and Client Secret to backend `.env`

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions on Zeabur.

## 📝 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

**RandomHuang**
- GitHub: [@RandomHuang](https://github.com/RandomHuang)

## 🙏 Acknowledgments

Built with ❤️ using modern web technologies.
