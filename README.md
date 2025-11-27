# NextAuth.js Authentication App

A simple Next.js application with NextAuth.js authentication supporting:
- **Credentials** (email/password)
- **GitHub OAuth**
- **Google OAuth**
- **Role-based access control** (admin/user)
- **Middleware protection**
- **Mock API endpoints**

## Features

- ✅ Login with credentials (email/password)
- ✅ Login with GitHub OAuth
- ✅ Login with Google OAuth
- ✅ Protected routes with middleware
- ✅ Role-based pages (admin/user)
- ✅ Mock API endpoints
- ✅ Session management

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=your-secret-key-here-change-in-production

# Optional: For GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Optional: For Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Note:** You can generate `NEXTAUTH_SECRET` by running:
```bash
openssl rand -base64 32
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Test Credentials

The app includes mock users for testing:

- **Admin User:**
  - Email: `admin@example.com`
  - Password: `admin123`
  - Role: `admin`

- **Regular User:**
  - Email: `user@example.com`
  - Password: `user123`
  - Role: `user`

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # NextAuth API route
│   │   ├── users/route.ts                # Mock users API (admin only)
│   │   └── profile/route.ts              # User profile API
│   ├── admin/page.tsx                    # Admin-only page
│   ├── dashboard/page.tsx                # Main dashboard
│   ├── login/page.tsx                    # Login page
│   └── user/page.tsx                     # User profile page
├── components/
│   └── LogoutButton.tsx                  # Logout component
├── auth.ts                               # NextAuth configuration
├── middleware.ts                         # Route protection middleware
└── types/
    └── next-auth.d.ts                    # TypeScript definitions
```

## Pages

- `/` - Redirects to login or dashboard
- `/login` - Login page with all authentication options
- `/dashboard` - Main dashboard (protected)
- `/admin` - Admin panel (admin only)
- `/user` - User profile page (protected)

## API Endpoints

- `GET /api/users` - Get all users (admin only)
- `POST /api/users` - Create a new user (admin only)
- `GET /api/profile` - Get current user profile

## OAuth Setup (Optional)

### GitHub OAuth

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL to: `http://localhost:3001/api/auth/callback/github`
4. Copy Client ID and Client Secret to `.env.local`

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Set Authorized redirect URIs to: `http://localhost:3001/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`

## Technologies Used

- Next.js 16 (App Router)
- NextAuth.js v5 (beta)
- TypeScript
- Tailwind CSS
