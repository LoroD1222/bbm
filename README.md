# BBM Safaris

The BBM Safaris website is a Next.js App Router application backed by a standalone Sanity Studio.

## Local setup

Requirements: Node.js 20.9 or newer and npm.

1. Copy `.env.example` to `.env.local` and add the Sanity project values.
2. Install the frontend dependencies with `npm ci`.
3. Install the Studio dependencies with `npm --prefix studio ci`.

Run the two applications in separate terminals:

```bash
npm run dev
npm --prefix studio run dev
```

The website opens at `http://localhost:3000` and Sanity Studio opens at `http://localhost:3333`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm --prefix studio run build
```

## Project structure

- `app/` — website routes and page styles
- `components/` — reusable React components
- `lib/` — trip data, Sanity client, and GROQ queries
- `public/` — website imagery and static assets
- `studio/` — standalone Sanity Studio and content schemas
