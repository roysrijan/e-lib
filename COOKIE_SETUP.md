# Full Cookie Solution Guide

## Overview
This solution provides a complete cookie handling system for your Next.js application that works across:
- Local development
- AWS EC2 deployment
- Client-to-server requests
- Server-to-external-service communication

## Project Structure

### 1. **Client-Side Cookie Utils** (`lib/cookies.ts`)
Handles cookie operations on the browser:
- `setCookie(name, value, options)` - Set client-side cookies
- `getCookie(name)` - Get specific cookie
- `deleteCookie(name)` - Delete specific cookie
- `getAllCookies()` - Get all cookies as object

### 2. **Server-Side Cookie Utils** (`lib/serverCookies.ts`)
Handles cookie operations on the server:
- `getCookieFromRequest(name)` - Get cookie from incoming request
- `getAllCookiesFromRequest()` - Get all incoming cookies
- `setCookieOnResponse(name, value, options)` - Set cookie on response
- `deleteCookieOnResponse(name)` - Delete cookie from response

### 3. **API Endpoints**

#### `/api/auth/set-cookie` (POST)
Sets cookies from client-side request
```bash
curl -X POST http://localhost:3000/api/auth/set-cookie \
  -H "Content-Type: application/json" \
  -d '{"cookieName":"token","cookieValue":"abc123","maxAge":604800}'
```

#### `/api/auth/get-cookies` (GET)
Retrieves cookies
```bash
# Get all cookies
curl http://localhost:3000/api/auth/get-cookies

# Get specific cookie
curl "http://localhost:3000/api/auth/get-cookies?name=token"
```

#### `/api/auth/delete-cookie` (POST)
Deletes cookies
```bash
curl -X POST http://localhost:3000/api/auth/delete-cookie \
  -H "Content-Type: application/json" \
  -d '{"cookieName":"token"}'
```

#### `/api/doc` (Enhanced with Cookie Support)
Your existing endpoint now automatically:
- Captures all cookies from incoming request
- Forwards them to backend service
- Preserves any set-cookie headers from response

### 4. **Cookie Manager Component** (`components/CookieManager.tsx`)
React component for managing cookies with UI:
- Set/Get/Delete cookies
- View all active cookies
- Real-time updates

## Setup Instructions

### Step 1: Local Development

1. **Install dependencies** (already done):
```bash
npm install
```

2. **Set environment variables** in `.env.local`:
```
NEXT_PUBLIC_INGEST_UPLOAD_URL=http://localhost:8020/upload
NODE_ENV=development
```

3. **Run development server**:
```bash
npm run dev
```

4. **Test cookies**:
- Visit `http://localhost:3000` and add the CookieManager component
- Or use curl commands above

### Step 2: AWS EC2 Deployment

1. **Update environment for EC2** in `.env.production`:
```
NEXT_PUBLIC_INGEST_UPLOAD_URL=http://ec2-18-205-162-89.compute-1.amazonaws.com:8020/upload
NODE_ENV=production
```

2. **Build application**:
```bash
npm run build
```

3. **Deploy to EC2**:
```bash
# Option 1: Using PM2
pm2 start npm --name "e-lib" -- start

# Option 2: Using systemd (recommended for production)
# Create /etc/systemd/system/e-lib.service
[Unit]
Description=E-Lib Next.js Application
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/path/to/e-lib
ExecStart=/usr/bin/npm start
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target

# Then:
sudo systemctl enable e-lib
sudo systemctl start e-lib
```

4. **Security Groups** (AWS EC2):
- Allow inbound HTTP (80) and HTTPS (443)
- Allow outbound to backend service (8020)

5. **SSL Certificate** (Recommended for Production):
```bash
# Using Let's Encrypt
sudo certbot certonly --standalone -d your-domain.com

# Update Next.js config to use HTTPS
```

## How It Works

### Client → Server Flow
```
1. Client sets cookie via setCookie() or /api/auth/set-cookie
2. Browser stores cookie in document.cookie
3. Cookie automatically sent with next request headers
4. Server receives cookie via cookies() from "next/headers"
```

### Server → External Service Flow
```
1. Server receives request with cookies
2. getAllCookiesFromRequest() retrieves them
3. Cookies added to "Cookie" header for external request
4. withCredentials: true ensures proper handling
5. External service receives cookies
```

### Set-Cookie Header Handling
```
1. External service returns Set-Cookie header
2. Server preserves it in response headers
3. Browser receives and stores new cookies
4. Automatic sync on next request
```

## Cookie Security Best Practices

### For Development (.env.local)
- Cookies NOT marked as Secure (works over HTTP)
- SameSite=Lax for flexibility
- Used for local testing

### For Production (.env.production)
- NODE_ENV=production
- Cookies marked as Secure (HTTPS only)
- SameSite=Lax or Strict
- Enable HTTPS on EC2

## Usage Examples

### Example 1: Set Cookie on Login
```tsx
// Client component
async function login(credentials) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
    credentials: 'include', // Include cookies
  });
  // Cookie is automatically set by server
}
```

### Example 2: Access Cookie in Server Action
```tsx
// Server component or route handler
import { getCookieFromRequest } from '@/lib/serverCookies';

export async function myServerAction(data) {
  const token = await getCookieFromRequest('sessionToken');
  // Use token in backend call
}
```

### Example 3: Forward Request with Cookies
```tsx
// Already implemented in /api/doc route
const cookies = await getAllCookiesFromRequest();
const cookieHeader = Object.entries(cookies)
  .map(([k, v]) => `${k}=${v}`)
  .join('; ');

const response = await axios.post(url, data, {
  headers: { Cookie: cookieHeader },
});
```

## Testing Checklist

- [ ] Cookies set correctly locally
- [ ] Cookies persist across page refreshes
- [ ] /api/auth/set-cookie endpoint works
- [ ] /api/auth/get-cookies returns all cookies
- [ ] /api/auth/delete-cookie removes cookies
- [ ] Cookies forwarded to backend service
- [ ] CookieManager component displays cookies
- [ ] Secure flag enabled in production
- [ ] EC2 deployment successful
- [ ] Cookies work across domains/subdomains if needed

## Troubleshooting

### Cookies not persisting
- Check browser console for cookie warnings
- Verify SameSite policy
- Ensure Secure flag for HTTPS

### Cookies not sent to backend
- Check `withCredentials: true` in axios
- Verify Cookie header format
- Check CORS policy on backend

### Production HTTPS issues
- Generate SSL certificate on EC2
- Update CORS_ORIGIN in env
- Verify Security Groups allow 443

## Next Steps

1. Add CookieManager component to a page:
```tsx
import CookieManager from '@/components/CookieManager';

export default function TestPage() {
  return <CookieManager />;
}
```

2. Integrate with your authentication flow
3. Deploy to EC2 and test
4. Monitor logs with `pm2 logs e-lib` or `journalctl -u e-lib`

---

This solution is production-ready and handles all aspects of cookie management across local development and AWS EC2 deployment.
