# Next.js 15 Monorepo with Turborepo

A production-ready monorepo featuring **unified authentication with internationalization (i18n)** and **role-based routing** using **Next.js 15**, **React 19**, and **Turborepo**.

## 🎯 Architecture Overview

This monorepo consists of three Next.js applications with shared packages:

### Applications

1. **Auth App** (`apps/auth`) - Port 3000
   - Single unified authentication portal
   - Server Actions for form handling
   - httpOnly cookie-based token storage
   - i18n support (English & Indonesian)
   - Role-based redirect after login

2. **INT App** (`apps/int`) - Port 3001
   - Internal portal for admin/employees
   - Role-based middleware protection (INT only)
   - Full authentication required for all routes
   - i18n support

3. **EXT App** (`apps/ext`) - Port 3002
   - External portal for customers
   - Mixed public and protected routes
   - Role-based middleware protection (EXT only for protected routes)
   - i18n support

### Shared Packages

```
packages/
├── shared-ui/          # Reusable React components (Button, Input, Card)
├── shared-utils/       # Utility functions (date-fns, lodash, cn)
├── shared-types/       # TypeScript type definitions
├── shared-i18n/        # i18n configuration and utilities
└── shared-config/      # Shared configurations
    ├── eslint-config/  # ESLint configurations
    ├── typescript-config/  # TypeScript configurations
    └── tailwind-config/    # Tailwind CSS configuration
```

## 🚀 Tech Stack

### Core Framework
- **Next.js 15.0.2** - Latest with App Router
- **React 19.0.0** - Latest stable
- **TypeScript 5.5** - Strict mode enabled

### Build & Tooling
- **Turborepo 2.x** - Monorepo build system
- **npm workspaces** - Package management
- **Tailwind CSS 3.4** - Styling
- **PostCSS + Autoprefixer** - CSS processing

### State & Data
- **Zustand 5.x** - Global state management
- **@tanstack/react-query v5** - Server state (React 19 compatible)
- **Axios 1.7** - HTTP client

### Forms & Validation
- **react-hook-form 7.x** - Form handling
- **Zod 3.x** - Schema validation
- **Server Actions** - Next.js 15 form submissions

### Internationalization
- **next-intl 3.20** - i18n (Next.js 15 + React 19 compatible)
- **Locales**: English (en), Indonesian (id)
- **Locale routing**: Always prefixed (e.g., `/en`, `/id`)

### Utilities
- **date-fns 3.6** - Date manipulation
- **lodash-es 4.17** - Tree-shakeable utilities
- **clsx + tailwind-merge** - className handling

### Code Quality
- **ESLint 9.x** - Linting
- **Prettier 3.x** - Code formatting
- **Husky 9.x** - Git hooks
- **lint-staged 15.x** - Pre-commit hooks

## 📦 Installation

```bash
# Clone the repository
cd next15-monorepo

# Install dependencies
npm install

# Start all apps in development
npm run dev

# Or start specific app
npm run dev:auth
npm run dev:int
npm run dev:ext
```

## 🔑 Authentication Flow

### 1. Single Login Page
Users visit the auth app at any locale:
- English: `http://localhost:3000/en`
- Indonesian: `http://localhost:3000/id`

### 2. Server Action Login
- Form uses Next.js 15 Server Actions (`useFormState` + `useFormStatus`)
- Submits to `/api/auth/login` API route
- Returns: `{ user, token, role: 'INT' | 'EXT', expiresIn }`

### 3. Secure Token Storage
- Token stored in **httpOnly cookie** for security
- Uses Next.js 15 async `cookies()` API
- Cookie settings:
  ```typescript
  {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  }
  ```

### 4. Role-Based Redirect
After successful login, redirect based on role:
- **INT role** → `http://localhost:3001/en` (INT app)
- **EXT role** → `http://localhost:3002/en` (EXT app)

### 5. Middleware Protection
Each app validates on every request:
- INT app: Checks for `role === 'INT'`
- EXT app: Checks for `role === 'EXT'` on protected routes only

## 🔐 Mock User Credentials

For testing purposes:

### Internal User (INT)
```
Email: admin@internal.com
Password: admin123
→ Redirects to INT app
```

### External User (EXT)
```
Email: customer@external.com
Password: customer123
→ Redirects to EXT app
```

## 🌐 Development URLs

| App | URL |
|-----|-----|
| Auth | http://localhost:3000/en |
| INT | http://localhost:3001/en |
| EXT | http://localhost:3002/en |

## 📝 Scripts

### Development
```bash
# Run all apps
npm run dev

# Run specific app
npm run dev:auth
npm run dev:int
npm run dev:ext
```

### Build
```bash
# Build all apps
npm run build

# Build specific app
npm run build:auth
npm run build:int
npm run build:ext
```

### Code Quality
```bash
# Lint all packages
npm run lint

# Type check
npm run type-check

# Format code
npm run format

# Check formatting
npm run format:check
```

### Clean
```bash
# Clean all build artifacts
npm run clean
```

## 🔧 Next.js 15 Specific Features

This project leverages Next.js 15 features:

### 1. Async Request APIs
```typescript
import { cookies, headers } from 'next/headers'

// All request APIs are now async
const cookieStore = await cookies()
const headersList = await headers()

// In page components
async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // ...
}
```

### 2. Server Actions
```typescript
'use server'

import { redirect } from 'next/navigation'

export async function loginAction(prevState, formData: FormData) {
  // Validation and processing
  // Store in httpOnly cookies
  redirect('/dashboard')
}
```

### 3. React 19 Hooks
```typescript
import { useFormState, useFormStatus } from 'react-dom'

// Progressive enhancement
const [state, formAction] = useFormState(serverAction, initialState)
const { pending } = useFormStatus()
```

### 4. TypeScript Config Files
All Next.js configs use `.ts` extension:
- `next.config.ts`
- `tailwind.config.ts`

## 🏗️ Project Structure

```
next15-monorepo/
├── apps/
│   ├── auth/                     # Authentication app (3000)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── actions/
│   │   │   │   │   └── auth.ts  # Server Actions
│   │   │   │   ├── api/auth/
│   │   │   │   │   ├── login/route.ts
│   │   │   │   │   └── validate/route.ts
│   │   │   │   └── [locale]/
│   │   │   │       ├── layout.tsx
│   │   │   │       └── page.tsx  # Login page
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── LanguageSwitcher.tsx
│   │   │   ├── locales/
│   │   │   │   ├── en/
│   │   │   │   └── id/
│   │   │   ├── schemas/
│   │   │   │   └── auth.schema.ts
│   │   │   ├── i18n.ts
│   │   │   └── middleware.ts     # i18n routing
│   │   ├── next.config.ts
│   │   └── package.json
│   │
│   ├── int/                      # Internal app (3001)
│   │   ├── src/
│   │   │   ├── app/[locale]/
│   │   │   │   ├── dashboard/
│   │   │   │   └── layout.tsx
│   │   │   ├── locales/
│   │   │   ├── i18n.ts
│   │   │   └── middleware.ts     # Auth + role check (INT)
│   │   └── package.json
│   │
│   └── ext/                      # External app (3002)
│       ├── src/
│       │   ├── app/[locale]/
│       │   │   ├── page.tsx
│       │   │   └── layout.tsx
│       │   ├── locales/
│       │   ├── i18n.ts
│       │   └── middleware.ts     # Auth + role check (EXT)
│       └── package.json
│
├── packages/
│   ├── shared-ui/
│   │   └── src/components/
│   │       ├── Button/
│   │       ├── Input/
│   │       └── Card/
│   ├── shared-utils/
│   │   └── src/
│   │       ├── cn.ts
│   │       ├── date/
│   │       ├── string/
│   │       ├── array/
│   │       └── number/
│   ├── shared-types/
│   │   └── src/
│   │       ├── auth.ts
│   │       ├── user.ts
│   │       ├── api.ts
│   │       └── common.ts
│   ├── shared-i18n/
│   │   └── src/
│   │       ├── config.ts
│   │       ├── types.ts
│   │       └── utils.ts
│   └── shared-config/
│       ├── eslint-config/
│       ├── typescript-config/
│       └── tailwind-config/
│
├── turbo.json                    # Turborepo config
├── package.json                  # Root package.json
└── README.md
```

## 🌍 Internationalization (i18n)

### Configuration
- **Supported locales**: `en` (English), `id` (Indonesian)
- **Default locale**: `en`
- **Locale prefix**: Always (e.g., `/en/dashboard`, `/id/dashboard`)

### Adding Translations

1. Add translations to locale files:
```json
// apps/auth/src/locales/en/auth.json
{
  "title": "Sign In",
  "email": "Email",
  "password": "Password"
}
```

2. Use in components:
```typescript
import { useTranslations } from 'next-intl'

function Component() {
  const t = useTranslations()
  return <h1>{t('title')}</h1>
}
```

### Language Switcher
Available in all apps to switch between locales dynamically.

## 🔒 Security Best Practices

### ✅ Implemented
- ✅ httpOnly cookies for token storage
- ✅ SameSite strict cookie policy
- ✅ Role-based access control in middleware
- ✅ Token expiration validation
- ✅ Secure cookie flag in production
- ✅ TypeScript strict mode
- ✅ Input validation with Zod
- ✅ Server-side authentication

### 🚨 Production Recommendations
- [ ] Use proper JWT with signing
- [ ] Implement refresh tokens
- [ ] Add rate limiting
- [ ] Use environment-specific secrets
- [ ] Implement CSRF protection
- [ ] Add security headers
- [ ] Use HTTPS only in production
- [ ] Hash passwords with bcrypt
- [ ] Implement proper session management

## 🚀 Deployment

### Environment Variables

Create `.env.local` in each app:

**apps/auth/.env.local**
```env
NEXT_PUBLIC_API_URL=https://api.yourcompany.com
NEXT_PUBLIC_INT_APP_URL=https://internal.yourcompany.com
NEXT_PUBLIC_EXT_APP_URL=https://app.yourcompany.com
```

**apps/int/.env.local**
```env
NEXT_PUBLIC_API_URL=https://api.yourcompany.com
NEXT_PUBLIC_AUTH_APP_URL=https://auth.yourcompany.com
NEXT_PUBLIC_APP_ROLE=INT
```

**apps/ext/.env.local**
```env
NEXT_PUBLIC_API_URL=https://api.yourcompany.com
NEXT_PUBLIC_AUTH_APP_URL=https://auth.yourcompany.com
NEXT_PUBLIC_APP_ROLE=EXT
```

### Build for Production
```bash
npm run build
```

### Deployment Options
- **Vercel** - Native Next.js support
- **AWS** - ECS/Fargate or Amplify
- **Docker** - Containerized deployment
- **Self-hosted** - Node.js server

## 📚 Adding Features

### Add a New Page
```typescript
// apps/int/src/app/[locale]/users/page.tsx
import { useTranslations } from 'next-intl'

export default function UsersPage() {
  const t = useTranslations()
  return <div>{t('users.title')}</div>
}
```

### Create a Shared Component
```typescript
// packages/shared-ui/src/components/Badge/Badge.tsx
import { cn } from '@repo/shared-utils'

export function Badge({ children, variant = 'default' }) {
  return (
    <span className={cn('badge', variant)}>
      {children}
    </span>
  )
}
```

### Add API Route
```typescript
// apps/int/src/app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Fetch users from database
  return NextResponse.json({ users: [] })
}
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies Out of Sync
```bash
# Clean and reinstall
npm run clean
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Regenerate types
npm run type-check
```

### Build Errors
```bash
# Clear Next.js cache
npm run clean
npm run build
```

## 📊 Performance Optimization

### Implemented
- ✅ Shared packages for code reuse
- ✅ Turborepo caching
- ✅ Tree-shakeable utilities (lodash-es)
- ✅ Tailwind CSS purging
- ✅ Server Components by default
- ✅ Client Components only when needed

### Recommendations
- Use React Query for data caching
- Implement pagination for large lists
- Use Next.js Image component
- Enable compression
- Implement code splitting
- Monitor bundle size

## 🤝 Contributing

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add my feature"

# Push and create PR
git push origin feature/my-feature
```

## 📄 License

ISC

---

**Built with ❤️ using Next.js 15, React 19, and Turborepo**
