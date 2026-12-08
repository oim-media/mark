# OIM Mark (`mark.oim.media`)

A Wikipedia-style multilingual astronomy encyclopedia built with **Astro** and **[`@oim-media/remark-oim`](https://www.npmjs.com/package/@oim-media/remark-oim)**.

Every diagram on the site is authored in plain Markdown (`![alt](/media/solar-system-orbits.oim.png "lang=en")`) and backed by a single ECDSA-signed `.oim.png` file that switches between **EN / ES / FR** and **Light / Dark** palettes without extra image assets.

## Local development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## License

Apache-2.0 — Copyright (c) 2026 Xue Studios LLC.
