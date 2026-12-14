
# error-pages-y49uil4r

Centralized error pages for the **y49uil4r** ecosystem.

**Templates:** 400, 401, 403, 404, 410, 429, 500, 502, 503, 504
**Stack:** Tailwind CSS v4 + Lucide + Inter + JetBrains Mono + Cloudflare Workers (Wrangler)

---

## What is this?

A centralized repository containing all the error page templates used across the y49uil4r ecosystem. Each project copies the templates it needs from here, ensuring a consistent design language everywhere.

## Why centralized?

- **No duplication:** A single source of truth.
- **Easy maintenance:** Update once, propagate everywhere.
- **Consistency:** Every project uses the same design system.
- **Scalability:** Adding a new project is trivial.

## Templates

| Template | Code | Icon | Usage |
| :--- | :--- | :--- | :--- |
| [`400.html`](templates/400.html) | 400 | `circle-alert` | Bad Request |
| [`401.html`](templates/401.html) | 401 | `key-round` | Unauthorized (Sign in required) |
| [`403.html`](templates/403.html) | 403 | `shield-off` | Forbidden (Access Denied) |
| [`404.html`](templates/404.html) | 404 | `search-x` | Not Found |
| [`410.html`](templates/410.html) | 410 | `file-x` | Gone (Content removed permanently) |
| [`429.html`](templates/429.html) | 429 | `gauge` | Too Many Requests (Rate limited) |
| [`500.html`](templates/500.html) | 500 | `server-crash` | Internal Server Error |
| [`502.html`](templates/502.html) | 502 | `unplug` | Bad Gateway |
| [`503.html`](templates/503.html) | 503 | `wrench` | Service Unavailable |
| [`504.html`](templates/504.html) | 504 | `clock` | Gateway Timeout |

> **Note:** Cloudflare Pages only automatically serves `404.html` for not-found routes. The other templates require either a paid plan (Custom Errors) or a Worker (which is what this project uses via `wrangler.jsonc` with `not_found_handling: "404-page"`) to be served correctly.

## Design

All templates share a common, minimal design:

- **Centered layout** — no card, no columns, no images.
- **Status badge** — slate gray with an animated dot.
- **Circular icon** — Lucide icon inside a soft gray circle.
- **Large code** — the HTTP status code as the main element.
- **Mono label** — the error name in JetBrains Mono.
- **Description** — a brief, human-readable explanation.
- **CTA** — "Back to the hub" (gray button) + "Report an issue" (link).
- **Footer** — canonical y49 Ecosystem footer with ecosystem links.

## Stack

- **HTML** — Semantic markup.
- **CSS** — [Tailwind CSS v4](https://tailwindcss.com/) (compiled at build time).
- **Icons** — [Lucide](https://lucide.dev/) (via CDN).
- **Fonts** — [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono).
- **Hosting / Dev** — [Cloudflare Workers](https://workers.cloudflare.com/) via [Wrangler](https://developers.cloudflare.com/workers/wrangler/).

## Project Structure

```
error-pages-y49uil4r/
├── README.md
├── LICENSE                       # MIT (code)
├── LICENSE-CONTENT               # All Rights Reserved (content)
├── package.json                  # Build scripts & dev dependencies
├── wrangler.jsonc                # Cloudflare Workers config
├── index.html                    # Preview page for all templates
├── _headers                      # Cloudflare headers rules
├── site.webmanifest              # PWA manifest
├── favicon.ico / favicon.svg     # Icons
├── apple-touch-icon.png
├── web-app-manifest-*.png
├── ABOUT
├── src/
│   ├── input.css                 # Tailwind entry point (@import "tailwindcss")
│   ├── app.js                    # Ecosystem hub logic (optional)
│   └── error.js                  # Generic error page script (Lucide + CTAs)
├── templates/
│   ├── 400.html
│   ├── 401.html
│   ├── 403.html
│   ├── 404.html
│   ├── 410.html
│   ├── 429.html
│   ├── 500.html
│   ├── 502.html
│   ├── 503.html
│   └── 504.html
└── dist/                         # Generated (ignored by git)
    ├── output.css
    ├── error.js
    ├── app.js
    ├── index.html
    └── *.html
```

## Usage

### 1. Build and preview locally

```bash
# Install dependencies
npm install

# Build all assets (CSS, JS, static files)
npm run build

# Start the dev server (Wrangler + Tailwind watch)
npm run dev
```

Then open: `http://localhost:8787/` (index) or `http://localhost:8787/404` (any error page).

### 2. Propagate manually to another project

```bash
# From error-pages-y49uil4r
cp templates/404.html ~/GitHub/my-project/
cp src/input.css ~/GitHub/my-project/src/
cp src/error.js ~/GitHub/my-project/src/
```

### 3. Verify the output

```bash
grep "text-6xl" dist/output.css
```

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run clean` | Remove `dist/` |
| `npm run build:css` | Compile Tailwind CSS (minified) |
| `npm run build:js` | Copy JS files to `dist/` |
| `npm run build:static` | Copy HTML, manifest, icons and metadata to `dist/` |
| `npm run build` | Full pipeline (clean + static + css + js) |
| `npm run watch:css` | Watch and rebuild CSS on changes |
| `npm run dev` | Build + run `wrangler dev` and `watch:css` concurrently |
| `npm run preview` | Build + run `wrangler dev` |
| `npm run deploy` | Build + deploy to Cloudflare Workers |

## License

This repository contains **code** and **content**, licensed separately.

### Code
All source code (HTML, CSS, scripts) is licensed under the **MIT License**. See [LICENSE](LICENSE).

### Content
All content (design, documentation, templates) is **All Rights Reserved**. See [LICENSE-CONTENT](LICENSE-CONTENT).

### Third-party assets
Any third-party assets (Lucide icons, fonts) are licensed under their respective licenses.

## Contact

- **Email:** [me@y49uil4r.com](mailto:me@y49uil4r.com)
- **GitHub:** [@y49uil4r](https://github.com/y49uil4r)
- **Website:** [https://me.y49uil4r.com](https://me.y49uil4r.com)

---

**Fast & Secure by Design.**
**Teaching is also securing.**