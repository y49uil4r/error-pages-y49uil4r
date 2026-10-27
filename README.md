# error-pages-y49uil4r

Centralized error pages for the **y49uil4r** ecosystem.

**Templates:** 404, 500, 502, 503, 504
**Stack:** Tailwind CSS v4 + Lucide + Inter + JetBrains Mono

---

## What is this?

A centralized repository that contains the templates for all error pages
used across the y49uil4r ecosystem. Each project copies the templates it
needs from here.

## Why centralized?

- **No duplication:** One source of truth.
- **Easy maintenance:** Update once, propagate everywhere.
- **Consistency:** All projects use the same design.
- **Scalability:** Adding a new project is trivial.

## Templates

| Template | Code | Icon | Use |
| :--- | :--- | :--- | :--- |
| [`404.html`](templates/404.html) | 404 | `search-x` | Not Found |
| [`500.html`](templates/500.html) | 500 | `server-crash` | Internal Server Error |
| [`502.html`](templates/502.html) | 502 | `unplug` | Bad Gateway |
| [`503.html`](templates/503.html) | 503 | `wrench` | Service Unavailable |
| [`504.html`](templates/504.html) | 504 | `clock` | Gateway Timeout |

**Note:** Cloudflare Pages only auto-detects `404.html`. The other
templates (500, 502, 503, 504) require a paid plan (Custom Errors) or a
Worker to be served.

## Design

All templates share a common design:

- **Centered layout** — no card, no columns, no images.
- **Status badge** — slate gray with animated dot.
- **Circular icon** — Lucide icon in a soft gray circle.
- **Large code** — the HTTP code as the hero element.
- **Mono label** — the error name in JetBrains Mono.
- **Description** — short, human-readable explanation.
- **CTA** — "Back to the hub" (slate button) + "Report an issue" (link).
- **Footer** — copyright + license links.

## Stack

- **HTML** — Semantic markup.
- **CSS** — [Tailwind CSS v4](https://tailwindcss.com/) (build time).
- **Icons** — [Lucide](https://lucide.dev/) (via CDN).
- **Fonts** — [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono).
- **Hosting** — N/A (this is a template repo, not a deployed site).

## Structure

```
error-pages-y49uil4r/
├── README.md
├── LICENSE                       # MIT (code)
├── LICENSE-CONTENT               # All Rights Reserved (content)
├── .gitignore
├── package.json
├── src/
│   └── input.css                 # Tailwind directives
├── dist/
│   └── output.css                # Generated (gitignored)
├── templates/
│   ├── 404.html
│   ├── 500.html
│   ├── 502.html
│   ├── 503.html
│   └── 504.html
├── docs/
│   ├── PROPAGATION.md            # How to propagate to projects
│   ├── CUSTOMIZATION.md          # How to customize each template
│   └── CHECKLIST.md              # Verification checklist
└── scripts/
    └── propagate.sh              # Automatic propagation script
```

## How to use

### 1. Propagate manually

```bash
# From error-pages-y49uil4r
cp templates/404.html ~/GitHub/mi-proyecto/
cp src/input.css ~/GitHub/mi-proyecto/src/
```

### 2. Propagate with the script

```bash
# From error-pages-y49uil4r
./scripts/propagate.sh ~/GitHub/mi-proyecto
```

### 3. Build the CSS

```bash
cd ~/GitHub/mi-proyecto
npm install
npm run build
```

### 4. Verify

```bash
grep "text-6xl" dist/output.css
```

### 5. Test locally

```bash
python3 -m http.server 8000
```

Open: `http://localhost:8000/404.html`

## Documentation

- **[docs/PROPAGATION.md](docs/PROPAGATION.md)** — How to propagate the templates to any project.
- **[docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)** — How to customize icons, colors, text, and more.
- **[docs/CHECKLIST.md](docs/CHECKLIST.md)** — Verification checklist for each propagation.

## Build

```bash
# Install dependencies
npm install

# Build CSS
npm run build

# Watch CSS (development)
npm run watch:css
```

## License

This repository contains **code** and **content**, licensed separately.

### Code
All source code (HTML, CSS, scripts) is licensed under the **MIT License**. See [LICENSE](LICENSE).

### Content
All content (design, documentation, templates) is **All Rights Reserved**. See [LICENSE-CONTENT](LICENSE-CONTENT).

### Third-Party Assets
Any third-party assets (Lucide icons, fonts) are licensed under their respective licenses.

## Contact

- **Email:** hello@y49uil4r.com
- **GitHub:** [@y49uil4r](https://github.com/y49uil4r)
- **Website:** [https://y49uil4r.com](https://y49uil4r.com)

---

**Fast & Secure by Design.**
**Teaching is also securing.**