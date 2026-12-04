# Ectoplasma for Notion

A custom dark theme for **Notion Desktop on macOS**, featuring electric-blue accents, subtle neon glow, and a cohesive dark interface.

Ectoplasma customizes the sidebar, editor, databases, menus, page icons, and desktop tab bar.

The theme is applied locally using Chrome DevTools Protocol (CDP), without modifying Notion's application files or requiring external hosting.

## Requirements

- macOS with [Notion Desktop](https://www.notion.com/desktop) installed at `/Applications/Notion.app`.
- Notion appearance set to **Dark** with **Standard** contrast.
- [Node.js 22.4+](https://nodejs.org/).

## Installation

1. [Download Ectoplasm](https://github.com/madebyspook/Ectoplasm-Notion) and extract the ZIP, or clone the repository.
2. Fully quit Notion.
3. Open Terminal and run:

   ```bash
   /bin/bash "/path/to/Ectoplasm-Notion/start.sh"
   ```

   Replace the path with the location of your downloaded repository.

4. Notion will launch with Ectoplasm applied.

Keep the loader running while using Notion to automatically style new tabs and apply theme updates.

### Optional: Launch as a macOS app

You can create a standalone launcher using macOS Automator:

1. Open **Automator** → **New Document** → **Application**.
2. Add the **Run Shell Script** action.
3. Paste the following, replacing the repository path:

   ```bash
   export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
   /bin/bash "/path/to/Ectoplasm-Notion/start.sh"
   ```

4. Save the application and use it to launch Notion with Ectoplasm.

## Troubleshooting

- **Theme not loading** — Fully quit Notion and relaunch using `start.sh`. Check that Dark appearance and Standard contrast are enabled.
- **Individual tabs missing styling** — Run `npm run inject` from the repository directory to reapply the theme without reloading Notion.
- **New tabs missing styling** — Check that the loader is still running. Rerun `start.sh` if it has stopped.
- **Loader errors** — Check `.logs/loader.log` for diagnostic information.

## Compatibility

Ectoplasma depends on Notion's internal desktop interface. Notion updates may occasionally break individual styles or theme injection.

## License

No license has been selected yet.
