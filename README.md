# Three Independent React Apps

This repository contains three independent React applications:

- **student-app/** - Student application
- **institution-app/** - Institution application  
- **verifier-app/** - Verifier application

## Setup

Each app is independent and must be set up separately.

### For each app:

1. Navigate to the app directory:
   ```bash
   cd student-app  # or institution-app or verifier-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Tech Stack

Each app includes:
- **Vite** - Build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing

## Pages

Each app includes the following routes:
- `/signin` - Sign in page
- `/signup` - Sign up page
- `/dashboard` - Dashboard page
- `/` - Redirects to Default Page

## Notes

- No backend integration
- No authentication logic
- No API calls
- No database connections
- Pure UI and routing only

