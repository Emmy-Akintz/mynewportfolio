# Emmy Akintz — Portfolio

Next.js multi-profile portfolio for **Ayomide Akintan (Emmy_Akintz)**.

Live: [emmy-akintz.netlify.app](https://emmy-akintz.netlify.app)

## Profiles

- **Software** — projects, experience, skills, education
- **Music** — YouTube / Instagram / Threads
- **Podcast** — The Emmy Akintz Show (YouTube + Spotify)

## App location

The site lives in [`client/`](client/) (Next.js 16 App Router + Tailwind + MongoDB APIs).

## Setup

```bash
cd client
cp .env.example .env.local
# fill in MONGODB_URI (and optional MONGODB_DB / NEXT_PUBLIC_SITE_URL)
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Without MongoDB, the site still renders; visits/feedback APIs need `MONGODB_URI`.

### Env vars

| Variable | Purpose |
|----------|---------|
| `MONGODB_URI` | Atlas connection string |
| `MONGODB_DB` | Database name (default in example: `emmy_portfolio`) |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for sitemap (prod: `https://emmy-akintz.netlify.app`) |

Set the same values in the **Netlify** dashboard for production.

### Books list

Edit [`client/src/lib/content/books.md`](client/src/lib/content/books.md) (`Title — Author`, one per line). Shown under Reading in Off the clock.

## Scripts (`client/`)

- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm start` — start production server
- `pnpm lint` — ESLint
- `pnpm typecheck` — TypeScript check

## Deploy (Netlify)

Root [`netlify.toml`](netlify.toml) builds `client/` with `@netlify/plugin-nextjs` and `publish = ".next"`.

After switching from the old Vite app, in the Netlify UI also:

1. **Build settings** → Publish directory should be `.next` (or clear UI override so `netlify.toml` wins — not `dist`)
2. **Redirects** → delete the legacy SPA rule `/* → /index.html` (status 200)
3. Set env vars above, then redeploy `main`
