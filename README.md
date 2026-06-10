# musi-k

A tiny music blog — paste a YouTube link, write a note, publish. Built to be fast and dependency-light.

## Tech stack
- **Frontend:** [petite-vue](https://github.com/vuejs/petite-vue) for reactive UI, vanilla CSS with cascade layers
- **Backend:** PHP + [ArrestDB](https://github.com/alixaxel/ArrestDB) (a small REST framework)
- **Database:** SQLite (WAL mode)
- **Build:** Parcel
- **Editor:** [pell](https://github.com/jaredreich/pell) rich-text editor

## Features
- Create / edit / delete posts with a rich-text editor
- YouTube URLs auto-convert to lazy-loaded `lite-youtube` embeds
- Hashtags become tag links, with tag filtering
- Infinite-scroll feed plus a "continuous play" mode
- Light / dark theme toggle (persisted to `localStorage`)

## Local development
Requires PHP 7.4+ (with the SQLite extension), Node 16+, and pnpm.

```bash
pnpm install
pnpm run dev            # parcel watch -> dist/
php -S localhost:8000   # in a second terminal
# open http://localhost:8000
```

## Configuration
The login route reads credentials from environment variables, so no secrets live in the repo:

```bash
export MUSIK_AUTH_USER="your-username"
export MUSIK_AUTH_PASSWORD="your-password"
```

## Project structure
```
api/        # ArrestDB REST endpoints + SQLite database
js/         # petite-vue app, youtube embed, utilities
css/        # cascade-layered styles (app, layouts, minimal theme)
partials/   # shared PHP head/foot/list templates
dist/       # parcel build output
```

---
by [alexrdz](https://alexrdz.me)
