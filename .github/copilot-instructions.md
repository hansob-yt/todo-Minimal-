# Copilot / AI Agent Instructions for todoapp

This file gives focused, actionable guidance for an AI coding agent working on this repository.

1) Big picture
- Single-page, client-side static app served with Vite. See scripts in [package.json](package.json#L1-L40).
- Data is a local JSON file: [db.json](db.json#L1-L50). The app fetches it in the browser (no separate backend).
- UI is hand-written DOM manipulation and templates in [src/main.js](src/main.js#L1-L200) and markup in [index.html](index.html#L1-L200).

2) Key files and their roles
- [index.html](index.html#L1-L200): app shell and where scripts/styles are included.
- [src/main.js](src/main.js#L1-L200): core application logic — reads `db.json`, populates `.pending-tasks` and `.completed-tasks`.
- [db.json](db.json#L1-L200): authoritative local data used by the UI during development.
- [src/style.css](src/style.css#L1): styling for the mobile layout.
- [package.json](package.json#L1-L40): use `npm run dev` / `npm run build` / `npm run preview` (Vite).

3) Developer workflow (commands)
- Install dependencies: `npm install` (Vite is a devDependency).
- Start dev server: `npm run dev` (open browser at the Vite address, typically http://localhost:5173).
- Build static assets: `npm run build`.
- Preview build: `npm run preview`.

4) Project-specific patterns and gotchas (do not change without review)
- Data access: the app fetches `./db.json` from the client. When editing tests/data, update `db.json` directly.
- Category naming: `db.json` uses capitalized categories (e.g. "Study") while `categoryIcons` in [src/main.js](src/main.js#L1-L120) includes a lowercase `study` key. Normalize category casing when matching icons.
- Simple DOM templating: `pending-tasks` is populated via `.map()` in [src/main.js](src/main.js#L1-L200). There is a bug where a template literal is not returned inside the `.map()` callback (so pending list can be empty). Prefer explicit `return` when transforming arrays.
- Static assets: icon paths in `categoryIcons` reference `./assets/...` — confirm file names and extensions exist in `assets/` before changing paths.

5) Integration points and external behavior
- Vite dev server serves `index.html` and static files; relative paths in `index.html` and `src/main.js` are resolved by Vite.
- No external APIs or back-end servers are configured; adding one requires changing fetch calls and possibly introducing a dev proxy in `vite.config.js`.

6) Typical tasks an agent may be asked to do (with examples)
- Fix the pending-tasks render bug: edit [src/main.js](src/main.js#L1-L200) so the `.map()` callback returns the markup.
- Normalize category comparison: either lower-case `t.category` when looking up `categoryIcons` or expand `categoryIcons` keys to match `db.json`.
- Add a small CRUD UI: read/write to `db.json` is currently static; to persist edits in development, recommend using `json-server` or a backend and document any added scripts in `package.json`.

7) Testing & debugging tips
- Open browser developer console to inspect console.log output produced by [src/main.js](src/main.js#L1-L200).
- Verify `db.json` is served by the dev server: visit `http://localhost:5173/db.json` while `npm run dev` is running.

8) When in doubt
- Prefer small, reversible changes. Run `npm run dev` locally to verify UI updates.
- When changing data flows (switching to an API, adding proxies), document changes in this file and add relevant scripts to [package.json](package.json#L1-L40).

If any of these sections are unclear or you want more examples (e.g., a suggested patch for the pending-tasks bug), tell me which area to expand.
