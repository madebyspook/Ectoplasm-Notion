# Ectoplasma — Agent Instructions

Ectoplasma is a custom macOS Notion Desktop theme. Preserve existing appearance and functionality unless explicitly requested otherwise.

## Architecture & Styling

- `src/main.scss` is the ordered SCSS entry point. Keep tokens and native mappings before component styles.
- Define design tokens in `src/abstracts/_variables.scss`, native Notion mappings in `_native-variables.scss`, shared colors in `_colors.scss`, and component styling in `src/sections/`.
- Prefer existing tokens and native mappings over custom selectors. Keep semantically distinct tokens separate, even when values match.
- Inspect actual DOM and computed styles through CDP before styling unfamiliar elements. Never guess selectors or native variables.
- Keep related styles and interaction states together, with concise comments identifying the affected UI elements.
- For interactive elements, consider default, hover, focus, selected, disabled, and menu-open states where applicable. Menu triggers should generally retain their hover styling while open.
- Inspect related components and states when fixing missing styling to catch similar omissions. Verify state attributes instead of assuming their implementation.
- Reuse existing mixins and tokens. Database buttons use `db-hover-button` or `db-frame-button`; non-button hover surfaces use `--spook-bg-interact`.
- Preserve native layout and behavior. Keep the Tab Bar's styling separate and scope icon glow to the icons themselves.
- Prefer simple, targeted CSS. Avoid redundant selectors, compatibility fallbacks, and unnecessary abstractions.

## Build & Runtime

- `npm run build` compiles SCSS into the tracked `dist/Ectoplasma.theme.css`. Never edit generated CSS directly.
- Keep version metadata synchronized across `src/main.scss`, `package.json`, and `package-lock.json`.
- `start.sh` launches Notion with CDP and starts `loader.js`. Build and watch commands do not launch Notion.
- `loader.js` handles lifecycle, logging, watching, and reconnection; `scripts/injector.cjs` handles CDP discovery and injection.
- Preserve startup, automatic injection, hot reload, reconnection, and single-instance protection unless explicitly changing them.
- Avoid new dependencies, helper layers, or infrastructure without a clear need.

## Inspection & Validation

- Use CDP for DOM and style inspection. Non-destructive interactions may be simulated to inspect hover, menu-open, and other UI states.
- Keep inspection read-only regarding user content. Never save sensitive page content, URLs, titles, IDs, or input values in reports.
- Distinguish verified observations from assumptions and unsuccessful inspections.
- For SCSS changes, run only `npm run build`.
- For JavaScript changes, use `node --check`; for shell changes, use `bash -n`.
- Validate once after completing changes. Do not introduce automated tests or additional checks unless requested.
- For refactors requiring identical styling, verify that the generated CSS behavior remains unchanged.
- Leave final visual verification to the user.

## Documentation & Handoff

- Keep public installation and usage instructions in `README.md` and development references in `DEVELOPMENT.md`.
- Keep documentation concise and avoid duplicating instructions.
- Summarize changes and mention any unverified behavior when completing a task.