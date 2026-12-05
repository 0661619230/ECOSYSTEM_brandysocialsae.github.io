# Brandysocialsae Agency

<p align="center">
  <img src="public/assets/readme-banner.png" width="100%" alt="Brandysocialsae Agency: Brandysocialsae Agency is a creative studio portfolio focused on content creation, social media…" />
</p>

<p align="center">
  <img src="public/assets/avatar-placeholder.svg" width="220" alt="Brandysocialsae Agency monogram avatar" />
</p>

<p align="center">
  <a href="https://github.com/brandysocialsae">GitHub</a> ·
  <a href="https://github.com/brandysocialsae/brandysocialsae.github.io">Repository</a>
</p>

Brandysocialsae Agency is a creative studio portfolio focused on content
creation, social media management, and human-first brand storytelling. The
avatar in this repository is an editable monogram placeholder; replace it with
approved Brandysocialsae artwork in `public/assets/avatar-placeholder.svg`.

## GitHub contribution activity

<div align="center">
  <a href="https://github.com/brandysocialsae">
    <img src="public/assets/github-contribution-stats.svg" width="760" alt="Daily GitHub contribution activity for brandysocialsae" />
  </a>
</div>

The chart is generated from GitHub's contribution calendar and refreshed daily.

## What’s here

- **Agency profile** — responsive home and about pages with the Brandysocialsae
  identity and profile links.
- **Stories** — responsive article and category pages for brand storytelling
  and thoughtful content planning.
- **Work timeline** — a home for approved project highlights and media.
- **Music player** — play public tracks, save audio files or links privately,
  and optionally pair this client with other ECO-SYS sites to share tracks and
  playback controls.
- **Installable site** — a progressive web app with an offline app shell.
- **Language showcase** — starter examples in eight programming and markup
  languages.
- **Optional API** — GitHub OAuth and protected-user features, configured
  separately from the public site.

## Run locally

```powershell
npm ci
npm run dev
```

Create a production build with `npm run build`. To run the optional API, copy
`api/.env.example` to `api/.env`, configure the required values, then run:

```powershell
npm ci --prefix api
npm --prefix api run dev
```

Do not put credentials in frontend variables or commit local `.env` files.

## Music privacy

Without pairing, audio files, saved URLs, and playback preferences stay in the
visitor’s browser. Pairing shares saved audio links and uploads imported audio
files to the configured music relay so other paired clients can play them.
Treat pairing codes like private access links; only pair with devices and
people you trust. Add a public track only when you have permission to publish
it in `src/music/playlist.ts`.

## Avatar and media

The home page displays a Brandysocialsae monogram avatar that opens in an
enlarged preview. Replace the SVG with approved agency artwork to personalize
it. Add only media approved for public display to this site.

## Language showcase

<!-- language-metrics:start -->
| Language | Equal starter share | Measured source share | Files | File types | Starter |
|----------|---------------------|-----------------------|-------|------------|---------|
| 🦀 Rust | 12.5% | 0.9% | 1 | `.rs` | [Open](./starters/rust/README.md) |
| 🐹 Go | 12.5% | 0.8% | 2 | `.go` | [Open](./starters/go/README.md) |
| 🐍 Python | 12.5% | 1.9% | 4 | `.py` | [Open](./starters/python/README.md) |
| 🔷 TypeScript | 12.5% | 55.3% | 30 | `.ts, .tsx` | [Open](./starters/typescript/README.md) |
| ⚡ JavaScript | 12.5% | 10.5% | 6 | `.js, .mjs, .cjs` | [Open](./starters/javascript/README.md) |
| 🗃️ SQL | 12.5% | 1.0% | 6 | `.sql` | [Open](./starters/sql/README.md) |
| 🎨 CSS | 12.5% | 28.9% | 5 | `.css` | [Open](./starters/css/README.md) |
| 🌐 HTML | 12.5% | 0.7% | 2 | `.html, .htm` | [Open](./starters/html/README.md) |
<!-- language-metrics:end -->

## License and security

The project is available under the MIT License; see [LICENSE.md](./LICENSE.md)
for the original upstream attribution and Brandysocialsae contributions. See
[SECURITY.md](./SECURITY.md) for reporting and deployment guidance.



