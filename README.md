# OIM Mark (`mark.oim.media`)

A Wikipedia-style multilingual astronomy encyclopedia built with **Astro** and **[`@oim-media/remark-oim`](https://www.npmjs.com/package/@oim-media/remark-oim)**.

<p align="center">
  <a href="https://mark.oim.media" target="_blank" rel="noopener noreferrer">
    <img src="docs/mark-demo.gif" alt="OIM Mark switching languages (EN, ES, FR) and Light/Dark themes on a single signed .oim.png diagram" width="760" />
  </a>
  <br />
  <sub><em>Live demo at <a href="https://mark.oim.media">mark.oim.media</a> — one signed <code>.oim.png</code> diagram rendered straight from Markdown across EN / ES / FR and Light / Dark themes.</em></sub>
</p>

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