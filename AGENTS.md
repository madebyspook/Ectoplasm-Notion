# Ectoplasma Notion

A custom macOS Notion Desktop theme within the Made by Spook ecosystem.

## Architecture

- `src/main.scss` — Ordered SCSS entry point. Keep tokens and native mappings before component styles.
- `src/abstracts/_variables.scss` — Design tokens.
- `src/abstracts/_native-variables.scss` — Native Notion variable mappings.
- `src/abstracts/_colors.scss` — Shared colors imported by the token and native mapping modules.
- `src/abstracts/_mixins.scss` — Shared styling mixins.
- `src/sections/` — Component styling.
- `start.sh` — Starts Notion with local CDP when needed and runs the loader.
- `loader.js` — Lifecycle, watching, logging, and reconnection.
- `scripts/injector.cjs` — CDP target discovery and CSS injection.

## Styling

- Preserve the established visual identity, native layout, and behavior unless explicitly requested otherwise.
- Prefer existing tokens, native mappings, and mixins over custom selectors. Preserve semantically distinct tokens.
- Inspect actual DOM, computed styles, and state attributes through CDP. Never guess selectors or native variables.
- Keep related component styles and interaction states together. Check related components for similar styling gaps.
- Account for relevant default, hover, focus, selected, disabled, and menu-open states. Preserve hover styling for open menu triggers when the open state can be verified.
- Use `db-hover-button` or `db-frame-button` for database buttons and `--spook-bg-interact` for non-button hover surfaces. The mixins default to hover-only styling. Use `$highlight-open-menu: true` for triggers verified to expose `aria-haspopup` and `aria-expanded="true"` while open.
- Keep Tab Bar styles in `src/sections/_tab-bar.scss` and scope icon glow to the icons themselves.
- Prefer simple, targeted CSS without redundant selectors or unnecessary compatibility fallbacks.

## Development

- Preserve startup, automatic injection, hot reload, reconnection, and single-instance protection for persistent loaders per user and checkout.
- `npm run build` generates the tracked `dist/Ectoplasma.theme.css`.
- Build and watch commands must not launch Notion.
- Version references: `src/main.scss`, `package.json`, `package-lock.json`.
- See [DEVELOPMENT.md](DEVELOPMENT.md) for manual setup and testing.

## Validation

- Keep user content read-only and exclude sensitive page content, URLs, titles, IDs, and input values from reports.
- Run applicable checks once after completing changes: `npm run build` for SCSS, `node --check` for JavaScript, and `bash -n` for shell scripts.
- Do not introduce automated test infrastructure unless requested.
- For appearance-preserving refactors, verify that compiled CSS behavior remains unchanged.
- Leave final visual verification to the user.
