# XXXXL Size 2027

Dual-mode measurement and input engine for [xxxxlsize2027.com](https://xxxxlsize2027.com).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What this build includes

- Sticky utility bar with IN/CM toggle, region filter, and My Fit Card
- Zustand store with localStorage persistence
- Body and plain-shirt measurement modes
- Canonical 0.1 mm math so inch/cm switching does not drift
- Live 4XL fit result, 4XT/4XB flags, and first-wash shrinkage allowance

## Cloudflare Workers and Pages

This app ships as a static Next.js export. `npm run build` writes the site to `out/`. Local `npm run dev` still uses the Next.js dev server.

Cloudflare Pages:

- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Build output directory: `out`

Cloudflare Workers:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Worker name must match `xxxxl2027` in `wrangler.jsonc`

Local Workers preview:

```bash
npm run preview
```

CLI deploys, after `npx wrangler login`:

```bash
npm run deploy
npm run pages:deploy
```
