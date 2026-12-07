# Development

Quick reference for developing Ectoplasma for Notion Desktop on macOS.

## Commands

```sh  
npm ci              # Install development dependencies
npm run build       # Fetch Brand tokens and compile dist/Ectoplasma.theme.css
npm run watch       # Fetch Brand tokens, then rebuild on SCSS changes
./start.sh          # Launch Notion with the theme loader
npm run inject      # Reapply compiled CSS without reloading Notion
```

## Development Workflow

1. Fully quit Notion and launch it using `start.sh`.
2. Run `npm run watch` in a separate terminal.
3. Edit SCSS files in `src/`. Changes are compiled and automatically applied to Notion.

Notion must use **Dark** appearance and **Standard** contrast.

Build and watch fetch Brand’s generated CSS at startup and bundle it into the theme. The generated Sass module in `.generated/` also lets text and icon glows use Brand’s shadow layers with local colors. Both commands require access to GitHub. Restart watch mode to fetch newer Brand tokens. [Brand token stylesheet](https://raw.githubusercontent.com/madebyspook/brand/main/src/tokens.css)

Local theme variables and the Notion content palette live in `src/abstracts/_variables.scss`.

**Test Page:** The Notion page [Notion Theme](https://app.notion.com/p/theworldofisica/Notion-Theme-40604a1094368071b852e02b122569ad?source=copy_link) contains a collection of blocks, databases, and other UI elements for testing theme styling and interactions.

## How the Injector Works

Ectoplasma uses Chrome DevTools Protocol (CDP) to apply its CSS to Notion without modifying the application itself.

- `start.sh` launches Notion with CDP enabled and starts `loader.js`.
- The loader connects to Notion's renderers, including the separate desktop Tab Bar.
- `scripts/injector.cjs` handles CSS injection into those renderers.
- The loader watches `dist/Ectoplasma.theme.css` and reapplies it whenever the file changes.
- New tabs, navigation, and renderer reconnections are handled automatically.

`npm run watch` only compiles SCSS; the loader handles injection. `npm run inject` performs a one-time injection of the current compiled CSS.

## Troubleshooting

- **Styling missing:** Run `npm run inject`.
- **New tabs not styled:** Check that the loader is running.
- **Changes not appearing:** Check the SCSS watcher and build output.
- **Loader errors:** Check `.logs/loader.log`.

If the CDP connection is unavailable, fully quit Notion and restart it through `start.sh`.
