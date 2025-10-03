# Testing Guide

## Running the Applications

```bash
# Start all apps
npm run dev

# Or start individual apps
npm run dev:auth  # Port 3000
npm run dev:int   # Port 3001
npm run dev:ext   # Port 3002
```

## Test Credentials

### Internal User (Admin/Employee)
- **Email**: `admin@internal.com`
- **Password**: `admin123`
- **Role**: INT
- **Redirect**: → http://localhost:3001/en (INT app dashboard)

### External User (Customer)
- **Email**: `customer@external.com`
- **Password**: `customer123`
- **Role**: EXT
- **Redirect**: → http://localhost:3002/en (EXT app home)

## Testing Flow

### 1. Authentication
1. Visit http://localhost:3000/en (Auth app)
2. Enter credentials from above
3. Click "Sign In"
4. You should be redirected based on role

### 2. Language Switching
- Click language switcher in header
- Available: English (🇺🇸 en) and Indonesian (🇮🇩 id)
- URL should update: `/en` → `/id`

### 3. Protected Routes

#### INT App (Internal)
- All routes require authentication
- Only INT role users can access
- Try accessing http://localhost:3001/en without login → redirects to auth
- Try accessing with EXT user → redirects to auth

#### EXT App (External)
- Public routes: `/` (home)
- Protected routes: `/profile`, `/orders`, `/wishlist`
- Only EXT role users can access protected routes
- Public routes accessible without login

### 4. Middleware Protection
- INT app checks role on every request
- EXT app checks role only for protected paths
- Invalid/expired tokens redirect to auth app

## Troubleshooting

### "Something went wrong" error
- Check if all apps are running on correct ports
- Check browser console for errors
- Verify credentials are correct

### Redirect not working
- Clear browser cookies
- Check that all 3 apps are running
- Verify environment variables in `.env.local`

### Cookie not set
- Check browser Application/Storage tab
- Look for `auth_token` cookie
- Should be httpOnly, sameSite=lax

### Token validation fails
- Token expires after 7 days
- Check token format in cookie (should be base64)
- Verify middleware is checking correct role

## Expected Behavior

### Successful Login (INT user)
1. Enter admin@internal.com / admin123
2. See "Signing In..." loading state
3. Redirect to http://localhost:3001/en/dashboard
4. See "Dashboard" page with INT content

### Successful Login (EXT user)
1. Enter customer@external.com / customer123
2. See "Signing In..." loading state
3. Redirect to http://localhost:3002/en
4. See "Home" page with EXT content

### Invalid Credentials
1. Enter wrong email/password
2. See error: "Invalid email or password"
3. Stay on login page

### Validation Errors
1. Leave email empty → "Email is required"
2. Enter invalid email → "Email is invalid"
3. Enter short password → "Password must be at least 6 characters"

## Testing Production Build

```bash
# Build all apps
npm run build

# Start in production mode
cd apps/auth && npm start  # Port 3000
cd apps/int && npm start   # Port 3001
cd apps/ext && npm start   # Port 3002
```

## API Endpoints

### Auth App
- `POST /api/auth/login` - Login endpoint
- `POST /api/auth/validate` - Token validation

### INT App
- All routes protected by middleware
- Dashboard: `/[locale]/dashboard`

### EXT App
- Public: `/[locale]` (home)
- Protected: `/[locale]/profile`, `/[locale]/orders`, `/[locale]/wishlist`
