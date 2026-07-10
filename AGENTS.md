# AGENTS.md

## What this is

React 19 + Vite 8 — Landing page MPLS (Masa Pengenalan Lingkungan Sekolah) SD Negeri Jomblang 2 Tahun Pelajaran 2026/2027. Statis, single-page, tanpa admin dashboard. Canvas-based twibbon editor outputs 1080x1080 images.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — Production build (Vite)
- `npm run preview` — Preview production build

**No test, lint, typecheck, or formatter scripts exist.** Do not attempt to run them.

## Stale README

`README.md` is unmodified Create React App boilerplate. It references `npm start`, `npm test`, `npm run eject` — none of which work. Ignore it; trust `package.json` scripts.

## Toolchain quirks

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin. There is no `tailwind.config.js`. Custom theme tokens live in `src/index.css` inside `@theme {}`. Custom utility classes (`.glass`, `.premium-shell`, `.premium-card`, `.premium-pill`, `.gradient-text`) are defined there too.
- `"type": "module"` in package.json — all imports are ESM.
- `react-router-dom` v7 is installed but **not used** — app is single-page with scroll navigation.

## Architecture

- **Single page** (`src/App.jsx`): renders Navbar + Home + Footer. No routing.
- **Home** (`src/pages/Home.jsx`): Hero section + Tentang MPLS + Jadwal Kegiatan (timeline 3 hari) + Cara Membuat Twibbon + Inline twibbon editor.
- **Editor flow**: `useCanvasEditor` hook (canvas state, zoom, rotation, drag, export) → `imageProcessor.js` (render, validate, compress, makeBlackTransparent).
- **Template** is a single hardcoded object in `src/data/templates.js` with `schoolInfo`. Frame image at `public/frames/frame.png`.
- **Frame fix**: `frame.png` has a black (non-transparent) center. `makeBlackTransparent()` converts black pixels to transparent before rendering.
- **Dark mode**: `DarkModeContext` with localStorage persistence, toggles `dark` class on `<html>`.

## Conventions

- All UI strings are in Bahasa Indonesia.
- JSX files use `.jsx` extension; hooks use `.js`.
- No TypeScript, no PropTypes.

## Deployment to VPS with CloudPanel

### Prerequisites

- VPS with Ubuntu 22.04/24.04 (minimal 1GB RAM)
- CloudPanel installed and running
- Domain pointed to VPS IP (A record)
- SSH access to VPS

### Step 1 — Build the project

```bash
cd "path/to/twibbon"
npm run build
```

Output: `dist/` directory containing `index.html`, `assets/`, `frames/`.

### Step 2 — Create site in CloudPanel

1. Login to CloudPanel: `https://YOUR_VPS_IP:8443`
2. **Sites** → **Add Site**
3. Select **Static** (no PHP/Node needed)
4. Enter domain (e.g., `mpls.sdnjomblang2.sch.id`)
5. Set **Site Root** to `/home/cloudpanel/htdocs/sdnsjomblang2`
6. Click **Add**

### Step 3 — Upload files via SSH

```bash
# From your local machine
scp -r dist/* root@YOUR_VPS_IP:/home/cloudpanel/htdocs/sdnsjomblang2/
```

Or using rsync:

```bash
rsync -avz dist/ root@YOUR_VPS_IP:/home/cloudpanel/htdocs/sdnsjomblang2/
```

### Step 4 — Set permissions (via SSH)

```bash
ssh root@YOUR_VPS_IP
chown -R cloudpanel:cloudpanel /home/cloudpanel/htdocs/sdnsjomblang2
chmod -R 755 /home/cloudpanel/htdocs/sdnsjomblang2
```

### Step 5 — Configure Nginx for SPA (via CloudPanel)

CloudPanel static sites may not handle SPA fallback by default. Add Nginx config:

1. CloudPanel → **Sites** → your site → **Vhost Config** (pencil icon)
2. Add inside the `server {}` block:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

3. **Save** and **Reload Nginx**.

### Step 6 — SSL with Let's Encrypt (via CloudPanel)

1. CloudPanel → **Sites** → your site → **SSL/TLS**
2. Click **Let's Encrypt**
3. Enter domain name
4. Click **Get Certificate**
5. Enable **Force HTTPS**

### Step 7 — Verify

Open `https://mpls.sdnjomblang2.sch.id` in browser. Verify:
- Landing page loads correctly
- Twibbon editor works (upload photo, frame appears with transparent center)
- Download produces 1080x1080 image
- Dark mode toggle works
- Mobile responsive

### Redeployment

When code changes, repeat Steps 1 and 3:

```bash
npm run build
rsync -avz --delete dist/ root@YOUR_VPS_IP:/home/cloudpanel/htdocs/sdnsjomblang2/
```

The `--delete` flag removes old files from dist that no longer exist.

### File structure on VPS

```
/home/cloudpanel/htdocs/sdnsjomblang2/
├── index.html
├── frames/
│   └── frame.png
└── assets/
    ├── index-xxxxx.css
    └── index-xxxxx.js
```
