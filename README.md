# NoteHub

A full-stack notes application built with Next.js (App Router). Users can sign up, log in, manage their profile and create, search, filter and delete personal notes.

**Live demo:** https://notehub-nazar.vercel.app

![NoteHub screenshot](docs/screenshot.png)

## Features

- Authentication with cookie-based sessions (sign up, sign in, sign out, session refresh)
- Protected routes via `proxy.ts` (private pages for authenticated users only)
- Profile page and profile editing (username)
- Notes: list with pagination, search with debounce, filter by tag
- Note details page and modal preview (parallel and intercepting routes)
- Note creation form with draft saved in local storage
- SSR with prefetching and hydration, CSR with TanStack Query
- SEO metadata and Open Graph tags

## Tech stack

- Next.js 16 (App Router), React, TypeScript
- TanStack Query (React Query)
- Zustand (auth state, note draft)
- Axios
- CSS Modules
- Deployed on Vercel

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/NazikViolin/09-auth.git
   cd 09-auth
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm start` runs the production build
- `npm run lint` runs ESLint

## Project structure

```
app/
  (auth routes)/      sign-in, sign-up
  (private routes)/   notes, profile
  @modal/             intercepted note preview modal
  api/                server route handlers (proxy to the backend)
components/           reusable UI components
lib/api/              axios instance, client and server API functions
lib/store/            Zustand stores
types/                shared TypeScript types
proxy.ts              route protection
```

## Backend

The app uses the NoteHub API (https://notehub-api.goit.study) through Next.js route handlers in `app/api`.
